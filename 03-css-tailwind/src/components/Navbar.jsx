import { useTheme } from '../context/ThemeContext'
import { SunIcon, MoonIcon, ShoppingCartIcon } from '@heroicons/react/24/outline'

export default function Navbar({ cartCount }) {
    const { theme, toggleTheme } = useTheme()

    return (
        <nav className="sticky top-4 mx-auto max-w-5xl p-3 flex items-center justify-between bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-xl shadow-md border border-white/80 dark:border-slate-700">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Mercado Livre</h1>
            <div className="flex items-center gap-4">
                <button className="relative text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
                    <ShoppingCartIcon className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
                </button>
                <button onClick={toggleTheme} className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
                    {theme === 'dark' ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
                </button>
            </div>
        </nav>
    )
}