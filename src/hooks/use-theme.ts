import { createContext, useContext } from "react"

import type { ThemeState } from "@/providers/theme-provider"

export const ThemeContext = createContext<ThemeState | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)

  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }

  return context
}
