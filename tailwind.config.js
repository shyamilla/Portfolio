/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#6366f1', // Indigo 500
                    light: '#818cf8',   // Indigo 400
                    dark: '#4f46e5',    // Indigo 600
                },
                secondary: {
                    DEFAULT: '#8b5cf6', // Violet 500
                    light: '#a78bfa',   // Violet 400
                    dark: '#7c3aed',    // Violet 600
                },
                accent: {
                    DEFAULT: '#ec4899', // Pink 500
                    light: '#f472b6',   // Pink 400
                    dark: '#db2777',    // Pink 600
                }
            },
            boxShadow: {
                'premium': '0 0 50px -12px rgba(99, 102, 241, 0.25)',
                'premium-hover': '0 0 60px -12px rgba(99, 102, 241, 0.4)',
                'glass-sm': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                'glass-md': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'rotate-ring': 'rotateRing 15s linear infinite',
                'rotate-ring-reverse': 'rotateRing 20s linear infinite reverse',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                    '50%': { transform: 'translateY(-20px) rotate(5deg)' },
                },
                rotateRing: {
                    from: { transform: 'rotate(0deg)' },
                    to: { transform: 'rotate(360deg)' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                    '50%': { opacity: '0.7', transform: 'scale(1.05)' },
                }
            },
            backdropBlur: {
                xs: '2px',
                '2xl': '40px',
                '3xl': '64px',
            }
        },
    },
    plugins: [],
}
