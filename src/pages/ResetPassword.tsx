import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return setMessage(`${error.message}. Open the newest link from your email.`);
    await supabase.auth.signOut();
    setDone(true);
    setMessage("Password changed. You can now log in.");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 text-[#364C3D]">
      <form onSubmit={save} className="w-full max-w-sm space-y-3 rounded-xl bg-white p-8 shadow-md">
        <h1 className="text-2xl font-bold">New password</h1>
        {!done && (
          <>
            <input className="w-full rounded-md border p-3" type="password" minLength={6} required
              placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="w-full rounded-md bg-[#364C3D] py-3 text-white">Save</button>
          </>
        )}
        {message && <p role="status">{message}</p>}
        <Link to="/login" className="block text-center underline">Back to login</Link>
      </form>
    </main>
  );
}
