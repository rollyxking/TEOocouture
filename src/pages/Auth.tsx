import { FormEvent, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { supabase } from "../lib/supabase";
import { SITE_URL, authMessage } from "../lib/site";

const input = "w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-3 text-base";

export default function Auth({ signup = false }: { signup?: boolean }) {
  const { user } = useAuth();
  const from = useLocation().state?.from ?? "/";
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  if (user) return <Navigate to={from} replace />;

  const email = form.email.trim().toLowerCase();
  const confirmUrl = `${SITE_URL}/confirmed`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    if (signup) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: form.password,
        options: { emailRedirectTo: confirmUrl, data: { fullName: form.fullName, phone: form.phone } },
      });
      if (error) setMessage(authMessage(error.message));
      else if (data.user && !data.user.identities?.length) setMessage("This email already has an account. Please log in.");
      else setMessage(`We sent a confirmation link to ${email}. Click it, then log in. Check spam too.`);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password: form.password });
      if (error) setMessage(authMessage(error.message));
    }
    setBusy(false);
  };

  const forgot = async () => {
    if (!email) return setMessage("Type your email first, then tap Forgot password.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${SITE_URL}/reset-password`,
    });
    setMessage(error ? authMessage(error.message) : "If that email has an account, a reset link is on its way.");
  };

  const resend = async () => {
    const { error } = await supabase.auth.resend({ type: "signup", email, options: { emailRedirectTo: confirmUrl } });
    setMessage(error ? authMessage(error.message) : "Confirmation email sent again.");
  };

  const field = (key: keyof typeof form, label: string, type: string) => (
    <input className={input} type={type} placeholder={label} aria-label={label} required
      minLength={key === "password" && signup ? 6 : undefined}
      value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 text-[#364C3D]">
      <form onSubmit={submit} className="w-full max-w-sm space-y-3 rounded-xl bg-white p-6 shadow-md sm:p-10">
        <h1 className="text-center text-3xl font-bold">TEO-Couture</h1>
        <p className="text-center text-sm">{signup ? "Create your account" : "Log in to shop"}</p>
        {signup && field("fullName", "Full name", "text")}
        {signup && field("phone", "Phone number", "tel")}
        {field("email", "Email", "email")}
        {field("password", "Password", "password")}
        {message && <p role="status" className="text-sm">{message}</p>}
        <button disabled={busy} className="w-full rounded-md bg-[#364C3D] py-3 font-semibold text-white disabled:opacity-50">
          {busy ? "Please wait…" : signup ? "Sign up" : "Log in"}
        </button>
        {!signup && (
          <button type="button" onClick={forgot} className="block w-full text-sm underline">Forgot password?</button>
        )}
        {email && (signup ? message.startsWith("We sent") : /not confirmed/i.test(message)) && (
          <button type="button" onClick={resend} className="block w-full text-sm underline">Resend confirmation email</button>
        )}
        <p className="text-center text-sm">
          {signup ? "Have an account? " : "New here? "}
          <Link className="font-semibold underline" to={signup ? "/login" : "/signup"} state={{ from }}>
            {signup ? "Log in" : "Sign up"}
          </Link>
        </p>
      </form>
    </main>
  );
}
