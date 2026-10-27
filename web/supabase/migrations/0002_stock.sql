-- Brydge: stock counts (19 Oct 2026).
-- Owner decision: checkout refuses more boxes than are left, a flavour at 0
-- shows "Sold out", and cancelling an order puts its boxes back.
-- `in_stock` stays as a manual "pause sales" switch on top of the count.

alter table public.products
  add column stock int not null default 0 check (stock >= 0);

-- Admin sees a low-stock warning at or below this many boxes.
alter table public.settings
  add column low_stock_at int not null default 10 check (low_stock_at >= 0);

-- ------------------------------------------------------------ place_order

-- Same as 0001, plus: takes each item's boxes off `stock` in the same
-- transaction, and refuses the whole order if any product doesn't have
-- enough. Rows are locked in product-id order, so two orders for the same
-- flavours can't deadlock, and two customers can't both buy the last box.
create or replace function public.place_order(p_order jsonb, p_items jsonb)
returns table (reference text, access_token uuid)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order public.orders;
  v_item  jsonb;
  v_name  text;
begin
  for v_item in
    select i from jsonb_array_elements(p_items) as i order by i->>'product_id'
  loop
    update public.products
       set stock = stock - (v_item->>'quantity')::int
     where id = (v_item->>'product_id')::uuid
       and stock >= (v_item->>'quantity')::int
    returning name into v_name;
    if v_name is null then
      -- The server action turns this into "only N left" for the customer.
      raise exception 'OUT_OF_STOCK:%', v_item->>'product_name' using errcode = 'P0001';
    end if;
  end loop;

  insert into public.orders
    (customer_name, customer_phone, customer_email, city, address, notes,
     subtotal, delivery_fee, total, currency)
  values
    (p_order->>'customer_name', p_order->>'customer_phone', nullif(p_order->>'customer_email', ''),
     p_order->>'city', p_order->>'address', nullif(p_order->>'notes', ''),
     (p_order->>'subtotal')::numeric, (p_order->>'delivery_fee')::numeric,
     (p_order->>'total')::numeric, coalesce(p_order->>'currency', 'USD'))
  returning * into v_order;

  insert into public.order_items (order_id, product_id, product_name, unit_price, quantity, line_total)
  select v_order.id, (i->>'product_id')::uuid, i->>'product_name', (i->>'unit_price')::numeric,
         (i->>'quantity')::int, (i->>'line_total')::numeric
  from jsonb_array_elements(p_items) as i;

  insert into public.order_events (order_id, to_status, note)
  values (v_order.id, 'pending', 'Order placed on the website (cash on delivery)');

  return query select v_order.reference, v_order.access_token;
end;
$$;

revoke all on function public.place_order(jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.place_order(jsonb, jsonb) to service_role;

-- ------------------------------------------- restock on cancel / un-cancel

-- Cancelling an order puts its boxes back; moving it out of "cancelled"
-- takes them again, and fails if they've been sold since.
create or replace function public.restock_on_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item record;
begin
  if new.status = 'cancelled' and old.status <> 'cancelled' then
    update public.products p
       set stock = p.stock + oi.quantity
      from public.order_items oi
     where oi.order_id = new.id and oi.product_id = p.id;
  elsif old.status = 'cancelled' and new.status <> 'cancelled' then
    for v_item in
      select product_id, product_name, quantity from public.order_items
       where order_id = new.id and product_id is not null
       order by product_id
    loop
      update public.products
         set stock = stock - v_item.quantity
       where id = v_item.product_id and stock >= v_item.quantity;
      if not found then
        raise exception 'OUT_OF_STOCK:%', v_item.product_name using errcode = 'P0001';
      end if;
    end loop;
  end if;
  return new;
end;
$$;

create trigger orders_restock
  after update of status on public.orders
  for each row execute function public.restock_on_status_change();
