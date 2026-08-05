import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useCart } from "../cart/CartContext";
import { api } from "../lib/api";

function money(n: number) {
  return n.toFixed(2);
}

export function CartDrawer() {
  const auth = useAuth();
  const cart = useCart();
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping = useMemo(() => (cart.subtotal >= 49 ? 0 : cart.items.length ? 4.99 : 0), [cart]);
  const total = cart.subtotal + shipping;

  if (!cart.isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={cart.close} />

      <aside className="absolute right-0 top-0 h-full w-full max-w-md overflow-auto bg-white shadow-2xl dark:bg-slate-950">
        <div className="flex items-center justify-between border-b border-orange-100 px-5 py-4 dark:border-slate-800">
          <div>
            <div className="text-sm font-semibold tracking-tight">Your cart</div>
            <div className="text-xs text-slate-500">{cart.count} item(s)</div>
          </div>
          <button
            onClick={cart.close}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-sm hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
          >
            Close
          </button>
        </div>

        <div className="p-5">
          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
              {error}
            </div>
          )}

          {cart.items.length === 0 ? (
            <div className="rounded-2xl border border-orange-100 bg-orange-50 p-6 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
              Your cart is empty. Add a few women’s tees to make it pop.
            </div>
          ) : (
            <div className="space-y-3">
              {cart.items.map((i) => (
                <div
                  key={i.productId}
                  className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold">{i.name}</div>
                      <div className="mt-1 text-xs text-slate-500">${money(i.price)} each</div>
                    </div>
                    <button
                      onClick={() => cart.remove(i.productId)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
                      <button
                        onClick={() => cart.setQuantity(i.productId, i.quantity - 1)}
                        className="px-3 py-2 text-sm hover:bg-orange-50 dark:hover:bg-slate-900"
                      >
                        −
                      </button>
                      <div className="min-w-10 text-center text-sm font-semibold">{i.quantity}</div>
                      <button
                        onClick={() => cart.setQuantity(i.productId, i.quantity + 1)}
                        className="px-3 py-2 text-sm hover:bg-orange-50 dark:hover:bg-slate-900"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-sm font-semibold">${money(i.price * i.quantity)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 rounded-2xl border border-orange-100 bg-orange-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="text-slate-600 dark:text-slate-300">Subtotal</div>
              <div className="font-semibold">${money(cart.subtotal)}</div>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div className="text-slate-600 dark:text-slate-300">Shipping</div>
              <div className="font-semibold">{shipping === 0 ? "Free" : `$${money(shipping)}`}</div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-orange-100 pt-3 dark:border-slate-800">
              <div className="text-slate-600 dark:text-slate-300">Total</div>
              <div className="text-lg font-semibold">${money(total)}</div>
            </div>
          </div>

          <div className="mt-4 grid gap-2">
            <button
              disabled={busy || cart.items.length === 0}
              onClick={async () => {
                setError(null);
                if (!auth.token) {
                  cart.close();
                  nav("/login");
                  return;
                }
                setBusy(true);
                try {
                  await api.post("/api/orders", {
                    items: cart.items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
                  });
                  cart.clear();
                  cart.close();
                  nav("/orders");
                } catch (err: any) {
                  setError(err?.response?.data?.error ?? "Checkout failed");
                } finally {
                  setBusy(false);
                }
              }}
              className="rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:from-orange-700 hover:to-amber-600 disabled:opacity-40 dark:from-orange-500 dark:to-amber-400"
            >
              {auth.token ? (busy ? "Placing order..." : "Checkout") : "Login to checkout"}
            </button>
            <button
              disabled={cart.items.length === 0}
              onClick={cart.clear}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-orange-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
            >
              Clear cart
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

