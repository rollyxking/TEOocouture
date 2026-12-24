import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { supabase } from "../lib/supabase";
import { useStore } from "../store/useStore";

export default function AccountButtons() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const cls = "px-4 py-2 rounded-lg text-sm font-semibold bg-[#364C3D] text-white hover:bg-[#9FAF8A]";

  if (!user) return <button className={cls} onClick={() => navigate("/login")}>Log in</button>;
  return (
    <div className="flex flex-wrap gap-2">
      <button className={cls} onClick={() => navigate("/account")}>Account</button>
      {isAdmin && <button className={cls} onClick={() => navigate("/admin")}>Admin</button>}
      <button className={cls} onClick={() => { useStore.getState().clearCart(); supabase.auth.signOut(); }}>Log out</button>
    </div>
  );
}
