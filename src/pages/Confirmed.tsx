import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Confirmed() {
  const [error] = useState(() =>
    new URLSearchParams(window.location.hash.slice(1)).get("error_description"));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // the link signs the person in; sign out so they log in themselves
    supabase.auth.getSession()
      .then(() => supabase.auth.signOut({ scope: "local" }))
      .then(() => setReady(true));
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 text-center text-[#364C3D]">
      <div className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8 shadow-md">
        <h1 className="text-2xl font-bold">{error ? "Link not valid" : "Congratulations! 🎉"}</h1>
        <p>{error ?? "Your email is confirmed. You can now log in."}</p>
        {ready && <Link to="/login" className="block rounded-md bg-[#364C3D] py-3 font-semibold text-white">Log in</Link>}
      </div>
    </main>
  );
}
