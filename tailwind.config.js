/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#195bac", // Brand Blue
                background: "#e9f4ff", // Global Light Background
                secondary: "#195bac", // Mapped to primary
                accent: "#195bac", // Replacing Dark Navy with Primary as requested
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
