import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";

export default function RequireAuth() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  if (loading) return <p className="p-8 text-center">Loading…</p>;
  return user ? <Outlet /> : <Navigate to="/login" state={{ from: pathname }} replace />;
}
