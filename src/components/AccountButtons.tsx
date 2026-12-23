import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { supabase } from "../lib/supabase";

export default function AccountButtons() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const cls = "px-4 py-2 rounded-lg text-sm font-semibold bg-[#364C3D] text-white hover:bg-[#9FAF8A]";

  if (!user) return <button className={cls} onClick={() => navigate("/login")}>Log in</button>;
  return (
    <div className="flex gap-2">
      {isAdmin && <button className={cls} onClick={() => navigate("/admin")}>Admin</button>}
      <button className={cls} onClick={() => supabase.auth.signOut()}>Log out</button>
    </div>
  );
}
