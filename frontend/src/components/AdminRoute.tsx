import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export function AdminRoute({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  if (!auth.token) return <Navigate to="/login" replace />;
  if (auth.role !== "ADMIN") return <Navigate to="/products" replace />;
  return <>{children}</>;
}

