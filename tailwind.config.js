
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                tungurahua: {
                    green: "#04A454",
                    red: "#EB262E",
                    gray: "#C4C1C6",
                    lightGreen: "#76CC98",
                    brown: "#7C5C3C",
                    bg: "#F9FAFB"
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
