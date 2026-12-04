import { useEffect, useState } from "react";
import { api, apiError } from "../lib/api";

type OrderItem = {
  productId: number;
  productName: string;
  unitPrice: string;
  quantity: number;
};

type Order = {
  id: number;
  createdAt: string;
  items: OrderItem[];
  total: number;
};

export function OrdersPage() {
  const [items, setItems] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/api/orders");
      setItems(res.data as Order[]);
    } catch (err) {
      setError(apiError(err, "Failed to load orders"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My orders</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Your recent purchases.
          </p>
        </div>
        <button
          onClick={load}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-8 text-sm text-slate-600 dark:text-slate-300">Loading…</div>
      ) : (
        <div className="mt-6 space-y-4">
          {items.map((o) => (
            <div
              key={o.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="font-semibold">Order #{o.id}</div>
                <div className="text-xs text-slate-500">{new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <div className="mt-3 divide-y divide-slate-200 text-sm dark:divide-slate-800">
                {o.items.map((i) => (
                  <div key={i.productId} className="flex items-center justify-between py-2">
                    <div className="font-medium">{i.productName}</div>
                    <div className="text-slate-600 dark:text-slate-300">
                      {i.quantity} × ${i.unitPrice}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-3 text-sm dark:border-slate-800">
                <div className="text-slate-600 dark:text-slate-300">Total</div>
                <div className="font-semibold">${Number(o.total).toFixed(2)}</div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="text-sm text-slate-600 dark:text-slate-300">
              No orders yet. Go to Products and click “Buy 1”.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

