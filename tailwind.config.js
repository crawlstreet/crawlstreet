/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'shell-gold': '#FFD700',
        'crab-red': '#E63946',
        'street-gray': '#2D3436',
        'office-blue': '#0077B6',
      },
      fontFamily: {
        pixel: ['Press Start 2P', 'monospace'],
      },
    },
  },
  plugins: [],
}
