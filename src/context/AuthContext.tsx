"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { sendRequest } from "@/services/api";

type User = {
  id: number;
  nome: string;
  email: string;
  foto_url?: string | null;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  signOut: () => Promise<void> | void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const sessionCheckStarted = useRef(false);

  const loadUser = useCallback(async () => {
    if (!localStorage.getItem("user")) {
      setLoading(false);
      return;
    }

    try {
      const usuario = await getMe();

      localStorage.setItem("user", JSON.stringify(usuario));
      setUser(usuario);
    } catch {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (sessionCheckStarted.current) return;
    sessionCheckStarted.current = true;
    void loadUser();
  }, [loadUser]);

  async function signIn(email: string, password: string) {
    const payload = { email, password };

    const response = await sendRequest(payload, "POST", "/auth/login");

    if (!response.success) {
      throw new Error(
        response.message || response.error || "Erro ao fazer login",
      );
    }

    const usuario = response.data;

    if (!usuario) {
      throw new Error("O servidor não retornou os dados do usuário.");
    }

    localStorage.setItem("user", JSON.stringify(usuario));
    setUser(usuario);
  }

  async function signUp(name: string, email: string, password: string) {
    const payload = { name, email, password };

    const response = await sendRequest(payload, "POST", "/auth/register");

    if (!response.success) {
      throw new Error(
        response.message || response.error || "Erro ao criar conta",
      );
    }
  }

  async function getMe() {
    const response = await sendRequest({}, "GET", "/auth/me");

    if (!response.success) {
      throw new Error(
        response.message || response.error || "Erro ao buscar usuário",
      );
    }

    return response.data;
  }

  async function signOut() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    setUser(null);

    const response = await sendRequest({}, "POST", "/auth/logout", false);

    if (!response.success) {
      throw new Error(response.message || "Erro ao encerrar sessão");
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, setUser, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }

  return context;
}
