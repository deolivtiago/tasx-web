import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { App } from "@/app.tsx"

import { ThemeProvider } from "@/providers/theme-provider.tsx"

const root = document.getElementById("root") as HTMLElement

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)
