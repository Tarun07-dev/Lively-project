import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  theme:  localStorage.getItem("lively-theme") || "forest",
  setTheme: (theme) => {
    localStorage.setItem("lively-theme", (theme)),
    set({ theme })},
}))