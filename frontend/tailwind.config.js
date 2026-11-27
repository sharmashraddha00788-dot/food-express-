/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f2', 100: '#ffe1e4', 200: '#ffc7cd', 300: '#ff9aa5',
          400: '#f56b79', 500: '#ef4f5f', 600: '#e23744', 700: '#cb202d',
          800: '#9e1b25', 900: '#7a161d',
        },
        ink: '#1c1c1c',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(18px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        shimmer: { '0%': { backgroundPosition: '-400px 0' }, '100%': { backgroundPosition: '400px 0' } },
        pop: { '0%': { transform: 'scale(.6)', opacity: 0 }, '70%': { transform: 'scale(1.08)' }, '100%': { transform: 'scale(1)', opacity: 1 } },
      },
      animation: {
        'fade-up': 'fadeUp .6s ease-out both',
        float: 'float 4s ease-in-out infinite',
        shimmer: 'shimmer 1.4s linear infinite',
        pop: 'pop .35s ease-out both',
      },
    },
  },
  plugins: [],
}
