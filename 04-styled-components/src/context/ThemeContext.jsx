import { createContext, useState, useEffect } from "react"
import { ThemeProvider as SCThemeProvider } from "styled-components"
import { lightTheme, darkTheme } from "../theme"

const getInitialTheme = () => {
    const saved = localStorage.getItem("theme")
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
};

export const ThemeContext = createContext()

export function ThemeProvider({ children }) {
    const [themeName, setThemeName] = useState(getInitialTheme())
    const theme = themeName === "light" ? lightTheme : darkTheme

    useEffect(() => {
        localStorage.setItem("theme", themeName)
    }, [themeName])

    const toggleTheme = () => setThemeName(prev => (prev === "light" ? "dark" : "light"))

    return (
        <ThemeContext.Provider value={{ themeName, toggleTheme }}>
            <SCThemeProvider theme={theme}>
                {children}
            </SCThemeProvider>
        </ThemeContext.Provider>
    )
}
