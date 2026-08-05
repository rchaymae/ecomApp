import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useCart } from "../cart/CartContext";
import { CartDrawer } from "./CartDrawer";

function cn(active: boolean) {
  return active
    ? "text-slate-900 dark:text-white"
    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white";
}

export function Layout() {
  const auth = useAuth();
  const cart = useCart();

  return (
    <div className="min-h-full bg-gradient-to-b from-orange-50 via-white to-white text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-orange-100 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
        <div className="border-b border-orange-100 bg-gradient-to-r from-orange-500 to-amber-400 text-white dark:border-slate-800">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2 text-xs">
            <div className="font-medium tracking-wide">Women’s Tees · New drops every week</div>
            <div className="hidden sm:block">Free shipping over $49</div>
          </div>
        </div>

        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/products" className="group flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-sm ring-1 ring-orange-200 dark:ring-slate-800">
              <span className="text-sm">TS</span>
            </span>
            <span className="text-slate-900 dark:text-white">
              Tee<span className="text-orange-600 dark:text-amber-300">Shop</span>
            </span>
          </Link>

          <nav className="flex items-center gap-4 text-sm">
            <NavLink to="/products" className={({ isActive }) => cn(isActive)}>
              Products
            </NavLink>
            {auth.token && (
              <NavLink to="/orders" className={({ isActive }) => cn(isActive)}>
                Orders
              </NavLink>
            )}
            {auth.role === "ADMIN" && (
              <NavLink to="/admin/products" className={({ isActive }) => cn(isActive)}>
                Admin
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <button
              onClick={cart.toggle}
              className="relative rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
              aria-label="Open cart"
              title="Cart"
            >
              Cart
              {cart.count > 0 && (
                <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-600 px-1 text-xs font-bold text-white ring-2 ring-white dark:ring-slate-950">
                  {cart.count}
                </span>
              )}
            </button>
            {auth.token ? (
              <>
                <div className="hidden max-w-[220px] truncate text-slate-600 dark:text-slate-300 sm:block">
                  {auth.email}
                </div>
                <button
                  onClick={auth.logout}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-md bg-gradient-to-r from-orange-600 to-amber-500 px-3 py-1.5 text-white shadow-sm hover:from-orange-700 hover:to-amber-600 dark:from-orange-500 dark:to-amber-400"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>

      <CartDrawer />

      <footer className="mt-10 border-t border-orange-100 bg-white/70 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 py-10 sm:grid-cols-3">
          <div>
            <div className="font-semibold">
              Tee<span className="text-orange-600 dark:text-amber-300">Shop</span>
            </div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Minimal demo store UI focused on women’s t‑shirts.
            </div>
          </div>
          <div className="text-sm">
            <div className="font-semibold">Shop</div>
            <div className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
              <div>Women’s Tees</div>
              <div>New arrivals</div>
              <div>Best sellers</div>
            </div>
          </div>
          <div className="text-sm">
            <div className="font-semibold">Support</div>
            <div className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
              <div>Shipping & returns</div>
              <div>Size guide</div>
              <div>Contact</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

