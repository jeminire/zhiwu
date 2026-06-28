/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sky-blue': '#4A90D9',
        'sky-blue-light': '#7CB5F5',
        'fresh-green': '#6ABF69',
        'fresh-green-light': '#A8E6A6',
        'auxiliary-green': '#B8E6B6',
        'text-primary': '#1F2937',
        'text-secondary': '#4B5563',
        'text-muted': '#9CA3AF',
        'surface': '#F9FAFB',
        'border': '#E5E7EB',
        'border-light': '#F3F4F6',
      },
      fontFamily: {
        sans: ['Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        serif: ['Noto Serif SC', 'Source Han Serif CN', 'serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}