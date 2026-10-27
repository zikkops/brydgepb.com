-- Brydge: agreed product copy (owner change list, 14 Oct 2026).
-- Final names (Crispy Almond, Crispy Strawberry, Crispy Dark Chocolate,
-- Matcha Coconut), taglines, descriptions, bar weights, nutrition,
-- ingredients, and a new allergens line. Slugs, prices and stock are left
-- alone. On a fresh project these updates find no rows and the seed (which
-- already has this copy) fills the table instead.

alter table public.products
  add column if not exists allergens text not null default '';

update public.products set
  name = 'Crispy Almond',
  tagline = 'Crisp & nutty',
  description = 'Almond pieces and a light, crispy crunch, with a rich, nutty flavour in every bite.',
  weight_grams = 45,
  nutrition = '{"protein":15,"calories":190,"carbs":17,"sugar":4,"fat":8,"fibre":2.6}'::jsonb,
  ingredients = 'Peanut butter, crushed almonds, milk protein concentrate (MPC), whey protein, sugar-free white chocolate, sugar-free dark chocolate, rice flakes, natural honey, maltitol, soy lecithin, natural almond flavour.',
  allergens = 'Milk, peanuts, almonds, soy.'
where slug = 'almond';

update public.products set
  name = 'Crispy Strawberry',
  tagline = 'Fruity & vibrant',
  description = 'Bright strawberry flavour with a light, crispy crunch. A sweet, fruity bite to savour.',
  weight_grams = 55,
  nutrition = '{"protein":20,"calories":250,"carbs":25.3,"sugar":4.9,"fat":10,"fibre":2.6}'::jsonb,
  ingredients = 'Peanut butter, milk protein concentrate (MPC), whey protein, sugar-free white chocolate, sugar-free dark chocolate, rice flakes, natural honey, maltitol, soy lecithin, natural strawberry flavour.',
  allergens = 'Milk, peanuts, soy.'
where slug = 'strawberry';

update public.products set
  name = 'Crispy Dark Chocolate',
  tagline = 'Rich & indulgent',
  description = 'Rich dark chocolate flavour with a light, crispy crunch. A satisfying bite for chocolate lovers.',
  weight_grams = 55,
  nutrition = '{"protein":20,"calories":254,"carbs":16,"sugar":2.5,"fat":13,"fibre":2.3}'::jsonb,
  ingredients = 'Peanut butter, milk protein concentrate (MPC), whey protein, sugar-free dark chocolate, rice flakes, natural honey, maltitol, soy lecithin, natural chocolate flavour.',
  allergens = 'Milk, peanuts, soy.'
where slug = 'dark-chocolate';

update public.products set
  name = 'Matcha Coconut',
  tagline = 'Fresh & balanced',
  description = 'The delicate flavour of matcha meets mellow coconut sweetness. A distinctive pairing to savour in every bite.',
  weight_grams = 45,
  nutrition = '{"protein":15,"calories":199,"carbs":14,"sugar":1.5,"fat":11,"fibre":1.5}'::jsonb,
  ingredients = 'Peanut butter, milk protein concentrate (MPC), whey protein, sugar-free white chocolate, matcha, coconut oil, allulose, natural coconut flavour.',
  allergens = 'Milk, peanuts.'
where slug = 'coconut-matcha';
