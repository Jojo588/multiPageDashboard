/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideOut: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0%)' },
        },

      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-in-out',
        'slideOut': 'slideOut 0.4s ease-in-out'
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),
    require("tailwindcss-animate"),
  ],
};
