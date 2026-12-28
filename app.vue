<template>
  <div>
    <Header />
    <NuxtPage />
    <Footer />
    <FloatingWidget />
  </div>
</template>

<script setup>
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const { t, locale } = useI18n()

// 站点主域名（末尾不带斜杠）
const siteUrl = String(runtimeConfig.public.siteUrl || 'https://adsmarch.com').replace(/\/+$/, '')

// 英文站为独立域名，路径与中文站不同
const EN_SITE = 'https://www.adsmarchglobal.com'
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

// 当前路径（保留语言前缀，去掉末尾斜杠）
const canonicalPath = computed(() => route.path.replace(/\/+$/, '') || '/')

const canonicalUrl = computed(() => `${siteUrl}${canonicalPath.value}`)

// 去掉语言前缀的路径（中文站路径）
const pathWithoutLocale = computed(() => {
  const stripped = canonicalPath.value.replace(/^\/(zh|en)(?=\/|$)/, '')
  return stripped || '/'
})

// /en/* 是中文站上的英文影子页，正式英文站为独立域名，这里不做索引
const isEnglishShadow = computed(() => /^\/en(\/|$)/.test(canonicalPath.value))

// 当前语言在 URL 上的前缀：默认语言 zh 不带前缀
const localePrefix = computed(() => (locale.value === 'zh' ? '' : `/${locale.value}`))

// 中文页地址
const zhUrl = computed(() => {
  const base = pathWithoutLocale.value === '/'
  return `${siteUrl}${base ? '/' : pathWithoutLocale.value}`
})

// 对应的英文站地址：有对应页则映射，没有的（careers/awards/contact/文章详情等）回落到英文站首页/列表页
const enUrl = computed(() => {
  const path = pathWithoutLocale.value
  const mapped = EN_PATH_MAP[path] || (path.startsWith('/articles') ? '/article' : '/')
  return `${EN_SITE}${mapped}`
})

// hreflang：中文站 ←→ 独立英文站
const hreflangLinks = computed(() => [
  { rel: 'alternate', hreflang: 'zh-CN', href: zhUrl.value },
  { rel: 'alternate', hreflang: 'en-US', href: enUrl.value },
  { rel: 'alternate', hreflang: 'x-default', href: zhUrl.value }
])

const ogImageUrl = `${useRequestURL().origin}/adsmarch.png`

// 面包屑文案：/路径 → [中文, English]
const BREADCRUMB_LABELS = {
  '/about': ['关于我们', 'About Us'],
  '/awards': ['奖项与荣誉', 'Awards'],
  '/careers': ['求贤', 'Careers'],
  '/jobs': ['热招职位', 'Open Roles'],
  '/insights': ['麦炽洞察', 'Insights'],
  '/contact': ['联系我们', 'Contact'],
  '/privacy-policy': ['隐私政策', 'Privacy Policy'],
  '/services': ['服务', 'Services'],
  '/services/app': ['APP 出海推广', 'App Growth'],
  '/services/ecommerce': ['跨境电商营销', 'Ecommerce Marketing'],
  '/services/marketing': ['市场传播', 'Marketing Communication'],
  '/services/seo': ['SEO 与 GEO', 'SEO & GEO'],
  '/services/design': ['广告创意设计', 'Creative Design'],
  '/services/kol': ['海外 KOL 营销', 'Overseas KOL Marketing'],
  '/services/training': ['出海培训', 'Training'],
  '/dtc': ['DTC 品牌独立站', 'DTC'],
  '/dtc/shopify-development': ['Shopify 开发', 'Shopify Development'],
  '/articles': ['洞察文章', 'Articles']
}

const breadcrumbJsonLd = computed(() => {
  const segments = pathWithoutLocale.value.split('/').filter(Boolean)
  if (!segments.length) return null

  const isEn = locale.value === 'en'
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: isEn ? 'Home' : '首页',
      item: `${siteUrl}${localePrefix.value || '/'}`
    }
  ]

  let acc = ''
  segments.forEach((segment, index) => {
    acc += `/${segment}`
    const labels = BREADCRUMB_LABELS[acc]
    items.push({
      '@type': 'ListItem',
      position: index + 2,
      name: labels ? labels[isEn ? 1 : 0] : segment.replace(/-/g, ' '),
      item: `${siteUrl}${localePrefix.value}${acc}`
    })
  })

  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items }
})

// 机构实体：供搜索引擎与 AI 生成式引擎引用
const organizationJsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: '麦炽科技',
  alternateName: 'AdsMarch',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.svg`,
  // 英文站为同一主体的独立域名站点
  sameAs: [`${EN_SITE}/`],
  description: t('seoMeta.description'),
  email: 'business@adsmarch.com',
  telephone: '+86-10-6295-6881',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'CN',
    addressRegion: '北京市',
    addressLocality: '北京'
  },
  areaServed: { '@type': 'Place', name: 'Worldwide' },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'business@adsmarch.com',
      telephone: '+86-10-6295-6881',
      availableLanguage: ['zh-CN', 'en']
    }
  ],
  knowsAbout: [
    '海外广告投放',
    'Meta Ads',
    'Google Ads',
    'TikTok Ads',
    '海外 KOL 营销',
    '广告创意设计',
    'Shopify 开发',
    'SEO',
    'GEO（生成式引擎优化）'
  ]
}))

const websiteJsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: 'AdsMarch 麦炽科技',
  inLanguage: 'zh-CN',
  publisher: { '@id': `${siteUrl}/#organization` }
}))

const jsonLdScripts = computed(() => {
  const list = [organizationJsonLd.value, websiteJsonLd.value]
  if (breadcrumbJsonLd.value) list.push(breadcrumbJsonLd.value)
  return list.map((item) => ({
    type: 'application/ld+json',
    innerHTML: JSON.stringify(item)
  }))
})

useHead(() => ({
  htmlAttrs: { lang: locale.value === 'en' ? 'en' : 'zh-CN' },
  link: [{ rel: 'canonical', href: canonicalUrl.value }, ...hreflangLinks.value],
  script: jsonLdScripts.value
}))

useSeoMeta({
  ogType: 'website',
  ogImage: ogImageUrl,
  ogSiteName: 'AdsMarch',
  ogUrl: () => canonicalUrl.value,
  ogLocale: () => (locale.value === 'en' ? 'en_US' : 'zh_CN'),
  ogLocaleAlternate: () => (locale.value === 'en' ? 'zh_CN' : 'en_US'),
  twitterCard: 'summary_large_image',
  twitterImage: ogImageUrl,
  // /en 影子页不进索引，英文内容以 adsmarchglobal.com 为准
  robots: () => (isEnglishShadow.value
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1')
})
</script>
