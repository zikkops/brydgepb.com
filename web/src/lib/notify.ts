import "server-only";

// New-order email to the team, sent through Resend's HTTP API (no SDK needed).
// Owner decision (19 Oct 2026): alerts by email. Without RESEND_API_KEY this
// does nothing, so ordering never depends on email.

// Resend only sends from a verified domain. Until Brydge's domain is verified
// there, its test sender works but only delivers to the Resend account's own
// email address, so NOTIFY_EMAIL_TO must be that address for now.
const FROM = process.env.NOTIFY_EMAIL_FROM || "Brydge orders <onboarding@resend.dev>";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export type OrderEmail = {
  id: string;
  reference: string;
  items: { name: string; quantity: number }[];
  total: string; // already formatted, e.g. "$63"
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  city: string;
  address: string;
  notes: string;
  lowStock: { name: string; stock: number }[];
};

export async function notifyNewOrder(order: OrderEmail, siteUrl: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  if (!key || !to) return;

  const rows: [string, string][] = [
    ["Items", order.items.map((i) => `${i.quantity} × ${i.name}`).join("\n")],
    ["Collect in cash", order.total],
    ["Customer", order.customerName],
    ["Phone", order.customerPhone],
    ["Email", order.customerEmail || "—"],
    ["Deliver to", `${order.address}\n${order.city}`],
    ["Notes", order.notes || "—"],
  ];
  const lowStock = order.lowStock.length
    ? `<p style="color:#A04150"><strong>Low stock:</strong> ${order.lowStock.map((p) => `${esc(p.name)} (${p.stock} left)`).join(", ")}</p>`
    : "";
  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#392519">New order ${esc(order.reference)}</h2>
    <table cellpadding="4" style="font-family:Arial,sans-serif;font-size:14px;color:#392519">
      ${rows.map(([k, v]) => `<tr><td style="color:#6b5a4e;vertical-align:top">${k}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}
    </table>
    ${lowStock}
    <p><a href="${siteUrl}/admin/orders/${order.id}">Open the order in the admin</a></p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: order.customerEmail || undefined,
        subject: `New order ${order.reference}: ${order.total}, ${order.customerName} (${order.city})`,
        html,
      }),
    });
    if (!res.ok) console.error("notifyNewOrder failed", res.status, await res.text());
  } catch (err) {
    console.error("notifyNewOrder failed", err);
  }
}
