/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#FFFFFF',
          soft:    '#F7F5FF',
        },
        ink: {
          DEFAULT: '#0E0E24',
          muted:   '#5C5C72',   /* slightly richer than #6B6B80 for readability */
        },
        purple: {
          brand:  '#5420C9',
          hover:  '#4015A5',
          light:  '#EDE8FC',
          pale:   '#F7F5FF',
          border: '#D0C8EC',
        },
        line: '#E8E4F3',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      /* Exact heights for 50 px buttons */
      height: {
        btn: '50px',
      },
      boxShadow: {
        xs:            '0 1px 3px rgba(14,14,36,0.07)',
        card:          '0 2px 12px rgba(14,14,36,0.06)',
        lift:          '0 6px 24px -4px rgba(14,14,36,0.11)',
        'lift-hover':  '0 10px 32px -4px rgba(14,14,36,0.14)',
        button:        '0 4px 16px rgba(84,32,201,0.26)',
        'button-hover':'0 6px 24px rgba(84,32,201,0.36)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      letterSpacing: {
        tightest: '-0.03em',
        tighter:  '-0.02em',
        tight:    '-0.01em',
      },
    },
  },
  plugins: [],
}
