import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-noto)', 'var(--font-inter)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        head: ['var(--font-head)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        jp: ['var(--font-jp)', 'Hiragino Sans', 'Yu Gothic', 'sans-serif'],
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
        // 英語サイト（html.font-en）では globals.css の CSS 変数で Faise Japan の配色に置き換わる
        beni: { DEFAULT: 'rgb(var(--c-beni, 122 48 45) / <alpha-value>)', deep: 'rgb(var(--c-beni-deep, 78 29 27) / <alpha-value>)' },
        shu: 'rgb(var(--c-shu, 210 73 43) / <alpha-value>)',
        washi: 'rgb(var(--c-washi, 238 236 231) / <alpha-value>)',
        sumi: 'rgb(var(--c-sumi, 29 27 26) / <alpha-value>)',
        // Faise Japan（英語サイト）
        paper: '#FBFBFA',
        ink: '#0A0A0A',
        sand: '#EBEBE8',
        mute: '#5A5A58',
        line: '#D6D6D2',
        accent: { DEFAULT: '#E8000B', deep: '#C20009' },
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
