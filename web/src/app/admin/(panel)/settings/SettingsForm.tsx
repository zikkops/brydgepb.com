"use client";

import { useActionState } from "react";
import { saveSettings } from "@/app/admin/actions";

export function SettingsForm({ lowStockAt }: { lowStockAt: number }) {
  const [message, action, pending] = useActionState(saveSettings, "");
  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="low_stock_at" className="label">Low-stock warning at (boxes)</label>
        <input id="low_stock_at" name="low_stock_at" type="number" min="0" step="1" defaultValue={lowStockAt} required className="field" />
        <p className="mt-1 text-xs text-espresso-soft">Orders page and new-order emails flag a flavour at or below this.</p>
      </div>
      <button disabled={pending} className="btn btn-dark">{pending ? "Saving…" : "Save"}</button>
      {message && <p role="status" className="text-sm font-semibold">{message}</p>}
    </form>
  );
}
