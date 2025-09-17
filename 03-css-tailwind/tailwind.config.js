// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Diz ao Tailwind para escanear todos os seus arquivos de código
  ],
  darkMode: 'class', // Habilita o modo escuro baseado em classe
  theme: {
    extend: {
      colors: {
        // Adicionando as cores do nosso projeto para fácil acesso
        primary: '#7b2ff7',
        secondary: '#2af598',
      },
      fontFamily: {
        // Adicionando a fonte Poppins como a fonte principal
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}