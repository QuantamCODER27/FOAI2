export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#a77f6d', // Light roast
          600: '#8c6251',
          700: '#6f4e37', // Coffee bean
          800: '#5c4033', // Dark roast
          900: '#4a332a', // Espresso
        },
        green: {
          light: '#e8f5e9',
          DEFAULT: '#2e7d32', // Leaf green
          dark: '#1b5e20', // Deep forest
          earth: '#384836', // Muted dark green
        },
        cream: {
          DEFAULT: '#f5f5dc',
          light: '#fafaf0',
          dark: '#e8e8d0',
        },
        stone: {
          DEFAULT: '#d6d3d1',
          light: '#e7e5e4',
          dark: '#a8a29e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}

