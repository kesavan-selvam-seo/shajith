/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Exact hex colors extracted directly from the PDF
        pdf: {
          crimson: '#8a1a18',   // Signature solid red / maroon block
          bg: '#f3f3f1',        // Signature warm alabaster background
          text: '#3c3c3a',      // Primary charcoal text
          muted: '#7a7a76',     // Secondary mid-grey text
          border: '#d2d2ce',    // Thin hairline divider rules
          borderDark: '#b9b9b5',// Secondary divider
          white: '#ffffff',
          darkBg: '#1e1e1e',    // Deep slate dark for CAD inspection
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
