import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { clearToken, getToken, setToken } from "../lib/storage";
import { decodeJwt } from "../lib/jwt";

type AuthState = {
  token: string | null;
  email: string | null;
  role: "USER" | "ADMIN" | null;
};

type AuthContextValue = AuthState & {
  login(email: string, password: string): Promise<void>;
  register(email: string, password: string): Promise<void>;
  logout(): void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function deriveState(token: string | null): AuthState {
  if (!token) return { token: null, email: null, role: null };
  const payload = decodeJwt(token);
  const role = payload?.role === "ADMIN" ? "ADMIN" : payload?.role === "USER" ? "USER" : null;
  const email = payload?.sub ?? null;
  return { token, email, role };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(() => deriveState(getToken()));

  useEffect(() => {
    // keep state in sync if other tabs modify token
    const onStorage = () => setState(deriveState(getToken()));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    return {
      ...state,
      async login(email: string, password: string) {
        const res = await api.post("/api/auth/login", { email, password });
        const token = res.data?.accessToken as string;
        setToken(token);
        setState(deriveState(token));
      },
      async register(email: string, password: string) {
        const res = await api.post("/api/auth/register", { email, password });
        const token = res.data?.accessToken as string;
        setToken(token);
        setState(deriveState(token));
      },
      logout() {
        clearToken();
        setState(deriveState(null));
      },
    };
  }, [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

