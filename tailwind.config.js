/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        lw: {
          deep: '#0d0b07',
          panel: '#181508',
          'panel-hi': '#201c0a',
          border: '#2e2810',
          'border-hi': '#4a3f1a',
          gold: '#d4a726',
          'gold-dim': '#8a6e18',
          ivory: '#f0e8c8',
          tan: '#e8d88a',
          stone: '#c8b87a',
          khaki: '#6b6040',
        },
      },
    },
  },
  plugins: [],
}
