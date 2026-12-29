export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#05080F',
        panel: '#0B1220',
        royal: '#2563EB',
        technical: '#38BDF8',
        muted: '#A5B3C8',
      },
      fontFamily: {
        sans: ['Inter', 'Inter Variable', 'sans-serif'],
        display: ['Space Grotesk', 'Space Grotesk Variable', 'sans-serif'],
        mono: ['JetBrains Mono', 'JetBrains Mono Variable', 'monospace'],
      },
    },
  },
  plugins: [],
}
