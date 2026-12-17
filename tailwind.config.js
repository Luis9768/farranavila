/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FCFBF7',
          100: '#F7F3EA',
          200: '#EFE6D5',
        },
        farra: {
          yellow: '#FFD000',
          yellowSoft: '#FFF4BF',
          orange: '#F05A1A',
          orangeHover: '#D9490B',
          orangeSoft: '#FFF0E8',
          green: '#15803D',
          greenSoft: '#DCFCE7',
          ink: '#18181B',
          muted: '#52525B',
        },
      },
      fontFamily: {
        display: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(24, 24, 27, 0.06), 0 1px 3px rgba(24, 24, 27, 0.04)',
        'card-hover': '0 18px 40px -10px rgba(240, 90, 26, 0.16), 0 4px 12px rgba(24, 24, 27, 0.06)',
        'cta': '0 10px 26px -6px rgba(240, 90, 26, 0.42)',
      },
    },
  },
  plugins: [],
};
