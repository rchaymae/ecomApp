import { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../auth/AuthContext";
import { useCart } from "../cart/CartContext";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  stock: number;
};

export function ProductsPage() {
  const auth = useAuth();
  const cart = useCart();
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [onlyInStock, setOnlyInStock] = useState(true);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    let list = items;
    if (onlyInStock) list = list.filter((p) => p.stock > 0);
    if (!s) return list;
    return list.filter((p) => (p.name + " " + p.description).toLowerCase().includes(s));
  }, [items, onlyInStock, q]);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/api/products");
      setItems(res.data as Product[]);
    } catch (err: any) {
      setError(err?.response?.data?.error ?? "Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 p-6 text-white shadow-sm">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-white/15 blur-2xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Women’s T‑Shirts
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Fresh tees, bright vibes.</h1>
            <p className="mt-2 max-w-xl text-sm text-white/90">
              A small demo store with JWT auth, product CRUD, and orders. Browse the drop, then grab your
              favorite.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/90">
              <span className="rounded-full bg-white/15 px-3 py-1">Soft cotton</span>
              <span className="rounded-full bg-white/15 px-3 py-1">Everyday fit</span>
              <span className="rounded-full bg-white/15 px-3 py-1">Easy returns</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={load}
              className="rounded-xl bg-white/15 px-4 py-2 text-sm font-medium ring-1 ring-white/30 hover:bg-white/20"
            >
              Refresh
            </button>
            {!auth.token ? (
              <a
                href="/login"
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm hover:bg-orange-50"
              >
                Login to order
              </a>
            ) : (
              <a
                href="/orders"
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm hover:bg-orange-50"
              >
                View orders
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[1fr_auto] sm:items-center">
        <input
          placeholder="Search women’s tees..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
        />
        <label className="flex select-none items-center justify-between gap-3 rounded-xl border border-slate-200 bg-orange-50 px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950">
          <span className="font-medium text-slate-700 dark:text-slate-200">In stock</span>
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="h-4 w-4 accent-orange-600"
          />
        </label>
      </div>

      {error && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-8 text-sm text-slate-600 dark:text-slate-300">Loading…</div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="relative">
                <div className="h-36 bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-100">
                    Women
                  </span>
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                    Tee
                  </span>
                </div>
                <div className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                  {p.stock > 0 ? `${p.stock} left` : "Sold out"}
                </div>
                <div className="absolute -bottom-8 left-4 grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-sm ring-1 ring-orange-100 dark:bg-slate-950 dark:ring-slate-800">
                  <svg viewBox="0 0 24 24" className="h-8 w-8 text-orange-600 dark:text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M8 5h8l1 4v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l1-4Z" />
                    <path d="M9 9c0 1.5 1.3 3 3 3s3-1.5 3-3" />
                  </svg>
                </div>
              </div>

              <div className="p-5 pt-12">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-base font-semibold tracking-tight">{p.name}</div>
                    <div className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                      {p.description}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-slate-900 dark:text-white">${p.price}</div>
                    <div className="mt-1 text-xs text-slate-500">Best seller vibe</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    {auth.token ? "Ready to checkout" : "Login to order"}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={p.stock < 1}
                      onClick={() => {
                        cart.add(
                          { productId: p.id, name: p.name, price: Number(p.price), stock: p.stock },
                          1,
                        );
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
                    >
                      Add
                    </button>
                    <button
                      disabled={!auth.token || p.stock < 1}
                      onClick={async () => {
                        try {
                          await api.post("/api/orders", { items: [{ productId: p.id, quantity: 1 }] });
                          await load();
                          alert("Order placed (qty 1). View it in Orders.");
                        } catch (err: any) {
                          alert(err?.response?.data?.error ?? "Order failed");
                        }
                      }}
                      className="rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-orange-700 hover:to-amber-600 disabled:cursor-not-allowed disabled:opacity-40 dark:from-orange-500 dark:to-amber-400"
                    >
                      Buy 1
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-sm text-slate-600 dark:text-slate-300">No products found.</div>
          )}
        </div>
      )}
    </div>
  );
}

