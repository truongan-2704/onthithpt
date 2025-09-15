import { create } from "zustand";

type Role = "student" | "teacher" | "admin";
type User = { id: string; name: string; email: string; role?: Role };

type AuthState = {
  user?: User;
  token?: string;
  setAuth: (u?: User, t?: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: undefined,
  token: undefined,
  setAuth: (user, token) => set({ user, token }),
  logout: () => set({ user: undefined, token: undefined }),
}));
