import { create } from "zustand";

export type Theme = "light" | "dark";

interface UIState {
  /** Whether the global sidebar is currently expanded. */
  sidebarOpen: boolean;
  /** Active color theme. */
  theme: Theme;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

/**
 * Atomic global UI store. Holds only cross-cutting presentational state
 * (sidebar visibility, theme) — never server or domain data, which belongs to
 * TanStack Query or the relevant feature slice.
 */
export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  theme: "light",
  openSidebar: () => set({ sidebarOpen: true }),
  closeSidebar: () => set({ sidebarOpen: false }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
}));
