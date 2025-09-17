import { createContext, useState, useEffect, useContext } from "react"


const ThemeContext = createContext()

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
    return useContext(ThemeContext)
}

export const ThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem("darkMode")
        if (stored) setDarkMode(stored === "true")
    }, [])

    useEffect(() => {
        localStorage.setItem("darkMode", darkMode)
    }, [darkMode])

    const toggleTheme = () => setDarkMode(prev => !prev)

    const mode = darkMode ? 'dark' : 'light'

    return (
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}