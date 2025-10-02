/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nasa-blue': '#0B3D91',
        'nasa-red': '#FC3D21',
        'nasa-gray': '#2D3748',
        'space-dark': '#0A0E27',
        'space-light': '#1A1F35',
        'cosmic-purple': '#6B46C1',
        'meteor-orange': '#ED8936',
        'star-yellow': '#ECC94B'
      },
      boxShadow: {
        'inner-light': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.05)',
        'glow': '0 0 15px rgba(11, 61, 145, 0.5)'
      },
      backgroundImage: {
        'stars': "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22 viewBox=%220 0 800 800%22%3E%3Cg fill=%22none%22 stroke=%22%23ffffff10%22 stroke-width=%221%22%3E%3Ccircle r=%221%22 cx=%22100%22 cy=%22100%22 /%3E%3Ccircle r=%221%22 cx=%22200%22 cy=%22150%22 /%3E%3Ccircle r=%221%22 cx=%22300%22 cy=%2250%22 /%3E%3Ccircle r=%221%22 cx=%22400%22 cy=%22250%22 /%3E%3Ccircle r=%221%22 cx=%22500%22 cy=%22150%22 /%3E%3Ccircle r=%221%22 cx=%22600%22 cy=%2250%22 /%3E%3Ccircle r=%221%22 cx=%22700%22 cy=%22250%22 /%3E%3C/g%3E%3C/svg%3E')",
      },
      animation: {
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
    },
  },
  plugins: [],
}