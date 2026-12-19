import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-noto)', 'var(--font-inter)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        mincho: ['var(--font-mincho)', 'var(--font-noto)', 'serif'],
      },
      colors: {
        brand: {
          sky: '#1FACE0',
          DEFAULT: '#2563D6',
          navy: '#14185C',
          tint: '#F2F7FD',
        },
        // Japan Launch LP の和のトーン（えんじ・朱・和紙・墨）
        // 英語サイト（html.font-en）では globals.css の CSS 変数で Faise Tokyo の配色に置き換わる
        beni: { DEFAULT: 'rgb(var(--c-beni, 122 48 45) / <alpha-value>)', deep: 'rgb(var(--c-beni-deep, 78 29 27) / <alpha-value>)' },
        shu: 'rgb(var(--c-shu, 210 73 43) / <alpha-value>)',
        washi: 'rgb(var(--c-washi, 238 236 231) / <alpha-value>)',
        sumi: 'rgb(var(--c-sumi, 29 27 26) / <alpha-value>)',
        // Faise Tokyo（英語サイト）
        paper: '#F8F8F6',
        ink: '#111111',
        mute: '#666666',
        line: '#DEDED9',
        accent: { DEFAULT: '#2046F5', deep: '#1636C9' },
        blue: {
          500: '#3b82f6',
          600: '#2563eb',
          accent: '#1d4ed8',
        },
        cyan: { 400: '#22d3ee', 500: '#06b6d4' },
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
