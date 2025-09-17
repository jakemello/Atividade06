import { createContext, useState, useEffect } from "react"

export const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem("darkMode")
        if (stored) setDarkMode(stored === "true")
    }, [])

    useEffect(() => {
        localStorage.setItem("darkMode", darkMode)
    }, [darkMode])

    const toggleTheme = () => setDarkMode(prev => !prev);

    const mode = darkMode ? 'dark' : 'light'

    return (
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}