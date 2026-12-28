// /sitemap.xml：中文站页面 + 跨域名 hreflang（英文站 adsmarchglobal.com）+ 动态洞察文章
const SITE_URL = String(process.env.NUXT_PUBLIC_SITE_URL || 'https://adsmarch.com').replace(/\/+$/, '')
const EN_SITE = 'https://www.adsmarchglobal.com'
const PB_BASE = 'https://admins.adsmarch.cn'

// 中文站静态页面
const STATIC_PATHS = [
  '/',
  '/about',
  '/awards',
  '/careers',
  '/jobs',
  '/insights',
  '/contact',
  '/privacy-policy',
  '/services/app',
  '/services/ecommerce',
  '/services/design',
  '/services/kol',
  '/services/marketing',
  '/services/seo',
  '/services/training',
  '/dtc/shopify-development'
]

// 中文路径 → 英文站路径（英文站为独立域名，路径不同；无对应页的回落首页）
const EN_PATH_MAP = {
  '/': '/',
  '/about': '/about-us',
  '/insights': '/article',
  '/privacy-policy': '/privacy-policy',
  '/services/app': '/services/app-growth-acquisition',
  '/services/ecommerce': '/services/ecommerce-management-growth',
  '/services/design': '/services/creative-strategy-production',
  '/services/kol': '/services/influencer-creator-marketing',
  '/services/seo': '/services/seo-geo',
  '/services/marketing': '/services/marketing',
  '/services/training': '/services/training',
  '/dtc/shopify-development': '/services/shopify-development'
}

const escapeXml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const enPath = (path) => EN_PATH_MAP[path] || (path.startsWith('/articles') ? '/article' : '/')

// 单条 url：中文页 + 指向英文站的 hreflang
const urlEntry = (path, lastmod) => {
  const zhUrl = `${SITE_URL}${path === '/' ? '/' : path}`
  const enUrl = `${EN_SITE}${enPath(path) === '/' ? '/' : enPath(path)}`
  const lastmodTag = lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ''
  const alternates = [
    `<xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(zhUrl)}"/>`,
    `<xhtml:link rel="alternate" hreflang="en-US" href="${escapeXml(enUrl)}"/>`,
    `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(zhUrl)}"/>`
  ].join('')

  return `<url><loc>${escapeXml(zhUrl)}</loc>${lastmodTag}${alternates}</url>`
}

export default defineEventHandler(async (event) => {
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600, s-maxage=3600')

  const entries = STATIC_PATHS.map((path) => urlEntry(path))

  // 动态文章：拉取失败时只输出静态页面，不影响 sitemap 可用性
  try {
    const res = await $fetch(`${PB_BASE}/api/collections/blogs/records`, {
      query: {
        filter: 'status = "published"',
        fields: 'slug,id,updated',
        perPage: 200,
        sort: '-publish_date'
      },
      timeout: 3000
    })

    for (const item of res?.items || []) {
      const slug = item.slug || item.id
      if (!slug) continue
      entries.push(urlEntry(`/articles/${slug}`, item.updated))
    }
  } catch {
    // 忽略：仅输出静态页面
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`
})
