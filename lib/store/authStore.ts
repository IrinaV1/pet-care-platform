import { User } from "@/types/user";
import { create } from "zustand";

type AuthStore = {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  clearUser: () => void;
};
export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) =>
    set({
      user,
      isAuthenticated: Boolean(user),
    }),

  clearUser: () =>
    set({
      user: null,
      isAuthenticated: false,
    }),
}));
