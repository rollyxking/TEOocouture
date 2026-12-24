import { FormEvent, useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { supabase } from "../lib/supabase";
import AccountButtons from "../components/AccountButtons";

const input = "w-full rounded-md border border-gray-300 px-3 py-2";
const statuses = ["pending", "paid", "shipped", "delivered", "cancelled"];

export default function Account() {
  const { user, isAdmin } = useAuth();
  const [profile, setProfile] = useState({ fullName: "", phone: "", address: "" });
  const [orders, setOrders] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setOrders(data);
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (user) setProfile((p) => ({ ...p, ...user.user_metadata }));
  }, [user?.id]);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ data: profile });
    setMessage(error ? error.message : "Profile saved.");
  };

  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) setMessage(error.message);
    load();
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4 text-gray-900 md:p-8">
      <div className="mx-auto max-w-5xl space-y-4">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">My dashboard</h1>
          <div className="flex flex-wrap items-center gap-3">
            <Link className="underline" to="/">Shop</Link>
            <AccountButtons />
          </div>
        </header>
        {message && <p role="status" className="rounded bg-yellow-100 p-3">{message}</p>}
        <div className="grid gap-4 md:grid-cols-3">
          <form onSubmit={save} className="space-y-3 self-start rounded-lg bg-white p-4">
            <h2 className="font-semibold">My details</h2>
            <p className="break-all text-sm text-gray-500">{user?.email}</p>
            {(["fullName", "phone", "address"] as const).map((k) => (
              <input key={k} className={input} placeholder={k === "fullName" ? "Full name" : k === "phone" ? "Phone" : "Delivery address"}
                value={profile[k]} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} />
            ))}
            <button className="w-full rounded-md bg-[#364C3D] py-2 text-white">Save</button>
          </form>
          <section className="space-y-3 md:col-span-2">
            <h2 className="font-semibold">{isAdmin ? "All customer orders" : "My orders"} ({orders.length})</h2>
            {!orders.length && <p>No orders yet.</p>}
            {orders.map((o) => (
              <article key={o.id} className="rounded-lg bg-white p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <strong>#{o.id.slice(0, 8)} · ₦{Number(o.total).toLocaleString()}</strong>
                  <span className="text-sm">{new Date(o.created_at).toLocaleDateString()}</span>
                </div>
                <p className="text-sm">{o.items.map((i: any) => `${i.quantity} × ${i.name} (${i.size})`).join(", ")}</p>
                {isAdmin ? (
                  <>
                    <p className="text-sm">{o.customer} · {o.phone} · {o.address}</p>
                    <select className="mt-2 rounded border p-1" value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}>
                      {statuses.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </>
                ) : <p className="text-sm font-semibold capitalize">{o.status}</p>}
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
