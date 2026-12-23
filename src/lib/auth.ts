import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async (u: User | null) => {
      setUser(u);
      const { data } = u
        ? await supabase.from("admins").select("user_id").eq("user_id", u.id).maybeSingle()
        : { data: null };
      setIsAdmin(!!data);
      setLoading(false);
    };
    supabase.auth.getSession().then(({ data }) => load(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setTimeout(() => load(s?.user ?? null), 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return { user, isAdmin, loading };
}

/** Runs the action only for signed-in users, otherwise sends them to login. */
export function useRequireLogin() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return async (action: () => void) => {
    const { data } = await supabase.auth.getSession();
    if (data.session) action();
    else navigate("/login", { state: { from: pathname } });
  };
}
