/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#14110E',
          muted: '#5C5145',
        },
        espresso: {
          DEFAULT: '#1B1713',
          light: '#27211C',
          border: '#383028',
        },
        cream: {
          DEFAULT: '#FFF3DC',
          muted: '#E4D5B7',
        },
        surface: {
          DEFAULT: '#FFFDF8',
          warm: '#FFF8EB',
        },
        sand: {
          DEFAULT: '#E4D5B7',
          strong: '#D1BEA0',
        },
        orange: {
          DEFAULT: '#E86A1F',
          hover: '#C95210',
          text: '#B8470B',
          soft: '#F59E56',
        },
        offwhite: {
          DEFAULT: '#F7F3EE',
          card: '#FFFDF8',
          sand: '#E4D5B7',
        },
      },
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
        frame: '22px',
        btn: '12px',
        tag: '8px',
      },
    },
  },
  plugins: [],
};
