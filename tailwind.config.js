/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['OPPOSans', 'sans-serif'],
      },
      spacing: {
        // 大屏留白也转 rem，随根字号整体缩放
        'safe-pc': '7.5rem',
        'safe-m': '15px',
      },
      maxWidth: {
        // 版心 = 1920 / 16，随根字号整体缩放
        'site': '120rem'
      },
      screens: {
        // 原来用的 min-[70rem] 任意变体在本项目 Tailwind 下不生成样式，改成命名断点
        'min70': '1120px',
        // 对齐「浏览器 75% 缩放」：桌面断点阈值整体下移到 0.75 倍，
        // 这样 13 寸笔记本（窗口约 1150）也能命中原本 1536/1920 那两套版式。
        // 必须保持数值递增，否则 Tailwind 按数值排序会互相覆盖
        'lg': '900px',
        'xl': '960px',
        '2xl': '1152px',
        '3xl': '1440px',
      }
    },
  },
  plugins: [],
}

