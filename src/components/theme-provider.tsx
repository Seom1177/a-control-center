import { createContext, useContext, useEffect, useRef, useState } from "react"
import { LazyStore } from '@tauri-apps/plugin-store';


export type Theme = "dark" | "light" | "system"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
}

const ThemeProviderContext: React.Context<ThemeProviderState> = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  const store = new LazyStore('settings.json',);
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const mountedRef = useRef(true)

  useEffect(() => {
    // let mounted = true

    async function loadTheme() {
      const stored = await store.get<{ value: Theme }>(storageKey)
      if (stored?.value && mountedRef.current) {
        setTheme(stored.value)
      }
    }

    loadTheme()

    // return () => {
    //   mounted = false
    // }
  }, [store, storageKey])

  useEffect(() => {
    const root = window.document.documentElement

    root.classList.remove("light", "dark")

    if (theme === "system") {
      // The theme on Gnome is tricky since it depends on gtk3 dark theme.
      // TODO: check https://github.com/tauri-apps/tao/pull/1141
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light"

      root.classList.add(systemTheme)
      return
    }

    root.classList.add(theme)
  }, [theme])

  const value = {
    theme,
    setTheme: async (theme: Theme) => {
      await store.set(storageKey, { value: theme });
      if (mountedRef.current) { setTheme(theme) }
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}