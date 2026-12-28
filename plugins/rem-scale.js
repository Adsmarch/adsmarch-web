// 把 Swiper 的 spaceBetween（px 数值）按根字号缩放，随整体 rem 方案一起缩小
// 例：大屏根字号 12px → $rs(24) = 18
export default defineNuxtPlugin(() => {
  const rs = (value) => {
    if (typeof document === 'undefined') return value
    const root = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    return Math.round(value * (root / 16) * 100) / 100
  }
  return { provide: { rs } }
})
