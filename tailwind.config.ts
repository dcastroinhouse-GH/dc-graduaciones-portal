import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#1e3a8a',
                    dark: '#1e40af',
                },
                secondary: {
                    DEFAULT: '#c7a35f', // Dorado
                },
                accent: {
                    DEFAULT: '#d97706',
                },
                background: {
                    DEFAULT: '#fdfbf7', // Cream
                },
                text: {
                    dark: '#1f2937',
                },
                status: {
                    success: '#10b981',
                    warning: '#f59e0b',
                    danger: '#ef4444',
                }
            },
            fontFamily: {
                sans: ['Inter', 'Roboto', 'sans-serif'],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
                '5xl': '2.5rem',
                '6xl': '3rem',
            },
            boxShadow: {
                'glow': '0 0 20px rgba(30, 58, 138, 0.5)',
                'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
            }
        },
    },
    plugins: [],
}

export default config;
