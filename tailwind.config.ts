import type { Config } from "tailwindcss";

export default {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                google: {
                    blue: '#4285F4',
                    red: '#EA4335',
                    yellow: '#FBBC05',
                    green: '#34A853',
                    'blue-50': '#E8F0FE', // Light backgrounds for badges/hover
                    'red-50': '#FCE8E6',
                    'yellow-50': '#FEF7E0',
                    'green-50': '#E6F4EA',
                    gray: '#F8F9FA', // Google Material background
                },
            },
            fontFamily: {
                sans: ['"Google Sans"', 'Roboto', 'Arial', 'sans-serif'], // Aspiring to Google Sans vibe, falling back
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                'google': '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
                'google-hover': '0 1px 3px 0 rgba(60,64,67,0.3), 0 4px 8px 3px rgba(60,64,67,0.15)',
            }
        },
    },
    plugins: [],
} satisfies Config;
