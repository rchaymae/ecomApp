import { useEffect, useState } from "react";
import { api } from "../lib/api";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  stock: number;
};

type Upsert = {
  name: string;
  description: string;
  price: number;
  stock: number;
};

const empty: Upsert = { name: "", description: "", price: 0, stock: 0 };

export function AdminProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<Upsert>(empty);
  const [saving, setSaving] = useState(false);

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
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Admin <span className="text-orange-600 dark:text-amber-300">·</span> Products
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Create, update and delete products.
          </p>
        </div>
        <button
          onClick={load}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <form
          className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          onSubmit={async (e) => {
            e.preventDefault();
            setSaving(true);
            try {
              await api.post("/api/products", {
                name: draft.name,
                description: draft.description,
                price: Number(draft.price),
                stock: Number(draft.stock),
              });
              setDraft(empty);
              await load();
            } catch (err: any) {
              alert(err?.response?.data?.error ?? "Create failed");
            } finally {
              setSaving(false);
            }
          }}
        >
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold">Create product</div>
            <div className="text-xs font-medium text-slate-500">Women’s tee catalog</div>
          </div>
          <div className="mt-3 space-y-3">
            <input
              placeholder="Name"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
              required
            />
            <textarea
              placeholder="Description"
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              className="h-28 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
              required
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Price"
                value={draft.price}
                onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
                type="number"
                min={0}
                step="0.01"
                required
              />
              <input
                placeholder="Stock"
                value={draft.stock}
                onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
                type="number"
                min={0}
                required
              />
            </div>
            <button
              disabled={saving}
              className="w-full rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-orange-700 hover:to-amber-600 disabled:opacity-50 dark:from-orange-500 dark:to-amber-400"
            >
              {saving ? "Saving..." : "Create"}
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-sm font-semibold">Existing products</div>
          {loading ? (
            <div className="mt-4 text-sm text-slate-600 dark:text-slate-300">Loading…</div>
          ) : (
            <div className="mt-4 space-y-3">
              {items.map((p) => (
                <ProductRow key={p.id} product={p} onChanged={load} />
              ))}
              {items.length === 0 && (
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  No products yet. Create your first one.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductRow({ product, onChanged }: { product: Product; onChanged: () => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Upsert>({
    name: product.name,
    description: product.description,
    price: Number(product.price),
    stock: product.stock,
  });
  const [busy, setBusy] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-medium">{product.name}</div>
          <div className="text-xs text-slate-500">${product.price} · stock {product.stock}</div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setEditing((v) => !v)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
          >
            {editing ? "Close" : "Edit"}
          </button>
          <button
            disabled={busy}
            onClick={async () => {
              if (!confirm("Delete this product?")) return;
              setBusy(true);
              try {
                await api.delete(`/api/products/${product.id}`);
                await onChanged();
              } catch (err: any) {
                alert(err?.response?.data?.error ?? "Delete failed");
              } finally {
                setBusy(false);
              }
            }}
            className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-50 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200 dark:hover:bg-red-950/60"
          >
            Delete
          </button>
        </div>
      </div>

      {editing && (
        <form
          className="mt-3 grid gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            try {
              await api.put(`/api/products/${product.id}`, {
                name: draft.name,
                description: draft.description,
                price: Number(draft.price),
                stock: Number(draft.stock),
              });
              setEditing(false);
              await onChanged();
            } catch (err: any) {
              alert(err?.response?.data?.error ?? "Update failed");
            } finally {
              setBusy(false);
            }
          }}
        >
          <input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
          />
          <textarea
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            className="h-24 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              value={draft.price}
              onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
              type="number"
              min={0}
              step="0.01"
            />
            <input
              value={draft.stock}
              onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-orange-500/40"
              type="number"
              min={0}
            />
          </div>
          <button
            disabled={busy}
            className="rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-orange-700 hover:to-amber-600 disabled:opacity-50 dark:from-orange-500 dark:to-amber-400"
          >
            {busy ? "Saving..." : "Save changes"}
          </button>
        </form>
      )}
    </div>
  );
}

