import {createContext, useContext} from "react"

export type Theme = typeof THEME_VALUES[number]

export const THEME_VALUES = [
    // Core modes
    "dark", "light", "system",
    // Neutral/base palettes
    "neutral", "stone", "zinc", "gray", "slate",
    // Brand accent palettes (override primary/accent only)
    "red", "orange", "amber", "yellow", "lime", "green", "emerald", "teal",
    "cyan", "sky", "blue", "indigo", "violet", "purple", "fuchsia", "pink", "rose",
]


type ThemeProviderState = {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
    theme: "system",
    setTheme: () => null,
}

export const ThemeProviderContext = createContext<ThemeProviderState>(initialState)


export const useTheme = () => {
    const context = useContext(ThemeProviderContext)

    if (context === undefined)
        throw new Error("useTheme must be used within a ThemeProvider")

    return context
}