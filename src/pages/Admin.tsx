import { FormEvent, useCallback, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../lib/auth";
import { supabase } from "../lib/supabase";

const blank = {
  id: "", name: "", description: "", regular_price: "", sale_price: "", sku: "",
  stock: "1", sizes: "S, M, L, XL", images: [] as string[], featured: false, published: true,
};
const input = "w-full border border-gray-300 rounded-md px-3 py-2 bg-white";
const box = "bg-white border rounded-lg p-4 space-y-3";

export default function Admin() {
  const { user, isAdmin, loading } = useAuth();
  const [form, setForm] = useState(blank);
  const [list, setList] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const queryClient = useQueryClient();
  const set = (key: string, value: unknown) => setForm((f) => ({ ...f, [key]: value }));

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setList(data);
    queryClient.invalidateQueries({ queryKey: ["products"] });
  }, [queryClient]);

  useEffect(() => { if (isAdmin) load(); }, [isAdmin, load]);

  if (loading) return <p className="p-8">Loading…</p>;
  if (!user) return <Navigate to="/login" state={{ from: "/admin" }} replace />;
  if (!isAdmin) return <p className="p-8">This account is not an admin. <Link className="underline" to="/">Go home</Link></p>;

  const upload = async (files: FileList | null) => {
    if (!files) return;
    setBusy(true);
    for (const file of Array.from(files)) {
      const path = `${crypto.randomUUID()}.${file.name.split(".").pop()}`;
      const { error } = await supabase.storage.from("products").upload(path, file);
      if (error) { setMessage(error.message); break; }
      const url = supabase.storage.from("products").getPublicUrl(path).data.publicUrl;
      setForm((f) => ({ ...f, images: [...f.images, url] }));
    }
    setBusy(false);
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const sizes = form.sizes.split(",").map((s) => s.trim()).filter(Boolean);
    if (!sizes.length) return setMessage("Add at least one size.");
    if (form.sale_price && Number(form.sale_price) >= Number(form.regular_price))
      return setMessage("Sale price must be lower than the regular price.");
    setBusy(true);
    const { id, ...rest } = form;
    const row = {
      ...rest, sizes,
      regular_price: Number(form.regular_price),
      sale_price: form.sale_price ? Number(form.sale_price) : null,
      stock: Number(form.stock),
    };
    const { error } = id
      ? await supabase.from("products").update(row).eq("id", id)
      : await supabase.from("products").insert(row);
    setBusy(false);
    setMessage(error ? error.message : "Product saved.");
    if (!error) { setForm(blank); load(); }
  };

  const edit = (p: any) => {
    setForm({
      id: p.id, name: p.name, description: p.description, sku: p.sku ?? "",
      regular_price: String(p.regular_price), sale_price: p.sale_price == null ? "" : String(p.sale_price),
      stock: String(p.stock), sizes: p.sizes.join(", "), images: p.images,
      featured: p.featured, published: p.published,
    });
    window.scrollTo(0, 0);
  };

  const remove = async (id: string) => {
    if (!window.confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) setMessage(error.message);
    load();
  };

  const field = (label: string, key: keyof typeof blank, props: object = {}) => (
    <label className="block text-sm font-medium">{label}
      <input className={input} value={String(form[key])} onChange={(e) => set(key, e.target.value)} {...props} />
    </label>
  );

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between mb-4">
          <h1 className="text-2xl font-bold">{form.id ? "Edit product" : "Add new product"}</h1>
          <Link to="/" className="underline">View shop</Link>
        </div>
        {message && <p role="status" className="mb-3 p-3 bg-yellow-100 rounded">{message}</p>}

        <form onSubmit={save} className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            <div className={box}>
              {field("Product name", "name", { required: true })}
              <label className="block text-sm font-medium">Description
                <textarea className={input} rows={6} value={form.description} onChange={(e) => set("description", e.target.value)} />
              </label>
            </div>
            <div className={box}>
              {field("Regular price (₦)", "regular_price", { type: "number", min: 0, required: true })}
              {field("Sale price (₦, optional)", "sale_price", { type: "number", min: 0 })}
              {field("SKU", "sku")}
              {field("Stock quantity", "stock", { type: "number", min: 0, step: 1, required: true })}
              {field("Sizes (comma separated)", "sizes")}
            </div>
          </div>
          <div className="space-y-4">
            <div className={box}>
              {(["published", "featured"] as const).map((k) => (
                <label key={k} className="flex gap-2 capitalize">
                  <input type="checkbox" checked={form[k]} onChange={(e) => set(k, e.target.checked)} />{k}
                </label>
              ))}
              <button disabled={busy} className="w-full bg-[#364C3D] text-white rounded-md py-2 disabled:opacity-50">
                {busy ? "Please wait…" : form.id ? "Update" : "Publish / Save"}
              </button>
              {form.id && <button type="button" className="underline text-sm" onClick={() => setForm(blank)}>Cancel edit</button>}
            </div>
            <div className={box}>
              <p className="text-sm font-medium">Product images (first one is the main image)</p>
              <input type="file" accept="image/*" multiple onChange={(e) => upload(e.target.files)} />
              <div className="grid grid-cols-3 gap-2">
                {form.images.map((url) => (
                  <button type="button" key={url} title="Remove" onClick={() => set("images", form.images.filter((u) => u !== url))}>
                    <img src={url} alt="Product, click to remove" className="h-20 w-full object-cover rounded" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </form>

        <h2 className="text-xl font-bold mt-8 mb-3">All products ({list.length})</h2>
        {list.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-3 bg-white border-b p-3">
            <img src={p.images[0] ?? "/placeholder.svg"} alt="" className="h-12 w-12 object-cover rounded" />
            <span className="flex-1">{p.name}{!p.published && " (draft)"}</span>
            <span>₦{Number(p.sale_price ?? p.regular_price).toLocaleString()}</span>
            <button className="underline" onClick={() => edit(p)}>Edit</button>
            <button className="underline text-red-600" onClick={() => remove(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
