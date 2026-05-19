import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#00d9ff',
        'neon-violet': '#b325ff',
        'neon-magenta': '#ff00ff',
        'neon-green': '#00ff88',
        'neon-red': '#ff0055',
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'glow': {
          '0%, 100%': { textShadow: '0 0 10px #00d9ff, 0 0 20px #00d9ff' },
          '50%': { textShadow: '0 0 20px #00d9ff, 0 0 30px #00d9ff, 0 0 40px #b325ff' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'neon-blue': '0 0 10px #00d9ff, 0 0 20px #00d9ff, 0 0 30px #00d9ff',
        'neon-violet': '0 0 10px #b325ff, 0 0 20px #b325ff, 0 0 30px #b325ff',
        'neon-magenta': '0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 30px #ff00ff',
      },
    },
  },
  plugins: [],
}

export default config
