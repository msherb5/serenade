/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: '#8B5CF6', // violet — music/nightlife feel
        surface: '#111111',
        overlay: 'rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}
