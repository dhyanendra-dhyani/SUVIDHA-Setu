/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#1B3A6B',
                    50: '#E8EDF5',
                    100: '#C5D1E6',
                    200: '#8FA3CC',
                    300: '#5975B3',
                    400: '#2D4F8C',
                    500: '#1B3A6B',
                    600: '#162F57',
                    700: '#112443',
                    800: '#0C192F',
                    900: '#070E1B',
                },
                saffron: {
                    DEFAULT: '#FF6B00',
                    50: '#FFF0E5',
                    100: '#FFD9B8',
                    200: '#FFB370',
                    300: '#FF8C29',
                    400: '#FF7A0D',
                    500: '#FF6B00',
                    600: '#E05E00',
                    700: '#B84D00',
                    800: '#8F3C00',
                    900: '#662B00',
                },
                india: {
                    green: '#138808',
                    saffron: '#FF9933',
                    white: '#FFFFFF',
                    navy: '#000080',
                    chakra: '#000080',
                },
                success: '#138808',
                warning: '#FFC107',
                error: '#DC3545',
                surface: '#F5F7FA',
                'text-primary': '#1A1A2E',
                'text-secondary': '#6B7280',
            },
            fontFamily: {
                sans: ['Noto Sans', 'Inter', 'system-ui', 'sans-serif'],
                inter: ['Inter', 'system-ui', 'sans-serif'],
                noto: ['Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Bengali', 'Noto Sans Tamil', 'Noto Sans Telugu', 'Noto Sans Gujarati', 'Noto Sans Kannada', 'Noto Sans Malayalam', 'Noto Sans Gurmukhi', 'sans-serif'],
            },
            fontSize: {
                'kiosk-xs': '14px',
                'kiosk-sm': '16px',
                'kiosk-base': '18px',
                'kiosk-lg': '22px',
                'kiosk-xl': '28px',
                'kiosk-2xl': '32px',
                'kiosk-3xl': '40px',
                'kiosk-4xl': '48px',
            },
            borderRadius: {
                'kiosk': '12px',
                'kiosk-card': '16px',
            },
            boxShadow: {
                'kiosk': '0 4px 20px rgba(0,0,0,0.08)',
                'kiosk-hover': '0 8px 30px rgba(0,0,0,0.12)',
                'kiosk-active': '0 2px 10px rgba(0,0,0,0.06)',
                'glass': '0 8px 32px rgba(31, 38, 135, 0.15)',
            },
            backdropBlur: {
                'glass': '10px',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'marquee': 'marquee 30s linear infinite',
                'breathing': 'breathing 3s ease-in-out infinite',
                'ripple': 'ripple 1.5s ease-out infinite',
                'wave': 'wave 1.2s ease-in-out infinite',
                'ken-burns': 'kenburns 6s ease-in-out infinite alternate',
                'border-glow': 'borderGlow 1.5s ease-in-out',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(-100%)' },
                },
                breathing: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                },
                ripple: {
                    '0%': { transform: 'scale(1)', opacity: '0.6' },
                    '100%': { transform: 'scale(2.5)', opacity: '0' },
                },
                wave: {
                    '0%, 100%': { height: '8px' },
                    '50%': { height: '24px' },
                },
                kenburns: {
                    '0%': { transform: 'scale(1)' },
                    '100%': { transform: 'scale(1.05)' },
                },
                borderGlow: {
                    '0%': { boxShadow: '0 0 0 0 rgba(255, 107, 0, 0)' },
                    '50%': { boxShadow: '0 0 20px 4px rgba(255, 107, 0, 0.4)' },
                    '100%': { boxShadow: '0 0 0 0 rgba(255, 107, 0, 0)' },
                },
            },
            minHeight: {
                'touch': '80px',
            },
            minWidth: {
                'touch': '80px',
            },
        },
    },
    plugins: [],
}
