/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#082B5C',
          blue: '#0057B8',
          'blue-dark': '#003C80',
          red: '#D71920',
          'red-dark': '#A81218',
          sky: '#EAF3FF',
          ink: '#122033',
          mist: '#F4F7FB'
        }
      },
      boxShadow: {
        soft: '0 18px 45px rgba(8, 43, 92, 0.12)'
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
