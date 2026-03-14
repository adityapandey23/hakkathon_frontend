"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { apiFetch } from "@/lib/api";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  UserInfo,
} from "@/types/auth";

interface AuthState {
  token: string | null;
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");
      const username = localStorage.getItem("username");
      const userRole = localStorage.getItem("userRole");
      return {
        token,
        user: token
          ? { id: userId ?? "", name: username ?? "", email: "", role: userRole ?? "user" }
          : null,
        isAuthenticated: !!token,
        isLoading: false,
      };
    }
    return {
      token: null,
      user: null,
      isAuthenticated: false,
      isLoading: true,
    };
  });

  const login = useCallback(async (data: LoginRequest) => {
    const { token, user } = await apiFetch<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
    localStorage.setItem("token", token);
    localStorage.setItem("userId", user.id);
    localStorage.setItem("username", user.name);
    localStorage.setItem("userRole", user.role);
    setState({ token, user, isAuthenticated: true, isLoading: false });
  }, []);

  const register = useCallback(async (data: RegisterRequest) => {
    const { token, user } = await apiFetch<AuthResponse>(
      "/api/auth/register",
      {
        method: "POST",
        body: JSON.stringify(data),
      },
    );
    localStorage.setItem("token", token);
    localStorage.setItem("userId", user.id);
    localStorage.setItem("username", user.name);
    localStorage.setItem("userRole", user.role);
    setState({ token, user, isAuthenticated: true, isLoading: false });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("userRole");
    setState({
      token: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }, []);

  return (
    <AuthContext value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
