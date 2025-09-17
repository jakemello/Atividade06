/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}"
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
            },
            boxShadow: {
                'card': '0 2px 4px var(--shadow)',
                'card-hover': '0 6px 14px var(--shadow)'
            },
        },
        screens: {
            'sm': '481px',
            'md': '769px',
            'lg': '1025px',
        }
    },
    plugins: [],
}
