// store/useAppStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserSession {
  id: string;
  name: string;
  role: string;
  schoolId: string;
  avatar?: string;
}

interface AppState {
  user: UserSession | null;
  activeYear: string; // ex: "2023-2024"
  isSidebarOpen: boolean;
  setUser: (user: UserSession | null) => void;
  setActiveYear: (year: string) => void;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      activeYear: "2023-2024",
      isSidebarOpen: true,
      setUser: (user) => set({ user }),
      setActiveYear: (year) => set({ activeYear: year }),
      toggleSidebar: () =>
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    }),
    { name: "eduflow-storage" }, // Persistance dans le localStorage
  ),
);
