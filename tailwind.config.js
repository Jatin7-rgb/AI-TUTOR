/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101117',
        panel: '#171820',
        muted: '#888995',
        line: '#292a35',
      },
    },
  },
  plugins: [],
}