<template>
    <div class="w-full px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem]  py-[3.5rem] md:py-[7.5rem] text-[#131416] max-w-site mx-auto">
        <button @click="goBack" class="inline-block text-[#7D86A1] text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] font-[600] leading-[1] text-left">
            <div class="flex gap-[0.5rem] items-center">
                <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.00792897 6.0069L3.45614 12L6 12L2.54781 6L6 -2.62268e-07L3.45614 -1.51073e-07L0.00792897 5.9931L0 5.9931L0.00395105 6L0 6.0069L0.00792897 6.0069Z" fill="#7D86A1"/>
                </svg>
                {{ $t('insightDetail.title') }}
            </div>
        </button>

        <div v-if="currentArticle">
            <h1 v-if="currentArticle.title" class="text-[2.5rem] md:text-[3rem] lg:text-[3.25rem] xl:text-[3.625rem] 2xl:text-[4rem] 3xl:text-[4.5rem] font-semibold mb-[1.5rem] md:mb-[2rem] leading-[1.2] mt-[3rem] md:mt-[4rem]">
                {{ currentArticle.title }}
            </h1>

            <div v-if="currentArticle.category || currentArticle.author || currentArticle.date" class="flex items-center flex-wrap gap-[0.5rem] md:gap-[1rem] text-[#131416] mb-[3rem] md:mb-[4rem] text-[1.125rem] md:text-[1.25rem] lg:text-[1.5rem] border-b-[1px] border-[#D9DDE8] pb-[3rem] md:pb-[4rem] font-semibold">
                <!-- <span v-if="currentArticle.category">{{ $t(`insightFilter.categories.${currentArticle.category}`) }}</span> -->
                <template v-if="currentArticle.author">
                    <!-- <span v-if="currentArticle.category">|</span> -->
                    <span>{{ locale === 'en' ? `Author: ${currentArticle.author_en || currentArticle.author}` : `作者:${currentArticle.author}` }}</span>
                </template>
                <template v-if="currentArticle.date">
                    <span v-if="currentArticle.category || currentArticle.author">|</span>
                    <span>{{ currentArticle.date }}</span>
                </template>
            </div>

            <div v-if="currentArticle.shortdesc" class="mb-[3.5rem] md:mb-[4.5rem]">
                <h2 class="text-[2rem] sm:text-[2.375rem] md:text-[3rem] xl:text-[3.5rem] font-semibold mb-[2rem] leading-[1.2]">
                    {{ locale === 'en' ? 'Overview' : '概述' }}
                </h2>
                <div class="blog-overview text-[1rem] md:text-[1.25rem] lg:text-[1.5rem] leading-[1.6]"
                    v-html="locale === 'en' && currentArticle.shortdesc_en ? currentArticle.shortdesc_en : currentArticle.shortdesc">
                </div>
            </div>

            <div v-if="currentArticle.reportFileUrl" class="mt-[3rem] md:mt-[4rem] min-w-[10rem] md:min-w-[15rem]">
                <a :href="currentArticle.reportFileUrl" target="_blank" download
                    class="inline-flex items-center gap-[0.5rem] px-[2rem] py-[0.75rem] md:px-[3rem] md:py-[1rem] bg-[#0043FF] text-white text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] font-semibold rounded-[2px] md:rounded-[0.25rem] hover:bg-[#103C93] transition-all h-[2.5rem] md:h-[4rem]">
                    <span>{{ locale === 'en' ? 'Read Full Report' : '阅读完整报告' }}</span>
                    <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"/>
                    </svg>
                </a>
            </div>

            <div v-if="currentArticle.sections_zh || currentArticle.sections_en" class="blog-rich-content text-[1rem] md:text-[1.25rem] lg:text-[1.5rem] leading-[1.5]" 
                :style="isPbId ? 'max-width: 800px; margin: 0 auto;' : undefined"
                v-html="locale === 'en' && currentArticle.sections_en ? currentArticle.sections_en : currentArticle.sections_zh">
            </div>

            <div v-if="currentArticle.reportFileUrl" class="mt-[3rem] md:mt-[4rem] min-w-[10rem] md:min-w-[15rem]">
                <a :href="currentArticle.reportFileUrl" target="_blank" download
                    class="inline-flex items-center gap-[0.5rem] px-[2rem] py-[0.75rem] md:px-[3rem] md:py-[1rem] bg-[#0043FF] text-white text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] font-semibold rounded-[2px] md:rounded-[0.25rem] hover:bg-[#103C93] transition-all h-[2.5rem] md:h-[4rem]">
                    <span>{{ locale === 'en' ? 'Read Full Report' : '阅读完整报告' }}</span>
                    <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"/>
                    </svg>
                </a>
            </div>
        </div>

        <div v-else class="py-[3rem] md:py-[4rem] animate-pulse">
            <div class="h-[3rem] md:h-[4.5rem] bg-[#E5E9F0] rounded-[0.375rem] w-[85%] mb-[1.5rem]"></div>
            <div class="h-[3rem] md:h-[4.5rem] bg-[#E5E9F0] rounded-[0.375rem] w-[45%] mb-[3rem]"></div>

            <div class="flex items-center gap-[1rem] pb-[3rem] border-b border-[#D9DDE8] mb-[4rem]">
                <div class="h-[1.5rem] bg-[#E5E9F0] rounded-[0.25rem] w-[7.5rem]"></div>
                <div class="h-[1.5rem] bg-[#E5E9F0] rounded-[0.25rem] w-[6.25rem]"></div>
                <div class="h-[1.5rem] bg-[#E5E9F0] rounded-[0.25rem] w-[5.625rem]"></div>
            </div>

            <div class="space-y-[1rem] mb-[4rem]">
                <div class="h-[2.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[30%] mb-[1.5rem]"></div>
                <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-full"></div>
                <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[95%]"></div>
                <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[80%]"></div>
            </div>

            <div class="space-y-[1rem]">
                <div class="h-[2.75rem] bg-[#E5E9F0] rounded-[0.375rem] w-[70%] mt-[3rem] mb-[1.5rem]"></div>
                <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-full"></div>
                <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[90%]"></div>
                <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[85%]"></div>
                <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[95%]"></div>
            </div>
        </div>
    </div>

    <div v-if="visibleList.length > 0" class="bg-[#000] text-[#fff] py-[3.5rem] w-full">
        <div class="max-w-site mx-auto px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem]">
            <div class="flex md:gap-[1.5rem] gap-[0.75rem] mb-[2rem] md:mb-[4rem]">
                <p class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">{{ $t('insightId.title') }}</p>
            </div>
            <div class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 md:gap-y-[2rem] gap-y-[0.75rem] md:items-start">
                <NuxtLink v-for="item in visibleList" :key="item.id" :to="{ path: localePath(`/articles/${item.slug || item.id}`), query: { collection: $route.query.collection || 'blogs' } }"
                    class="bg-[#000] text-[#fff] flex flex-col justify-between h-full insight-card group  rounded-[0.25rem] md:rounded-none md:bg-transparent md:relative md:pr-[1.5rem] md:border-[#454C5F] md:pb-[2rem]">
                    <InsightItem v-if="item" :item="item" :hide-mobile-image="true" :style-card-two="true" />
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import InsightItem from '~/components/insight-research/insight-item.vue'

const { $pb } = useNuxtApp()
const route = useRoute()
const { t, locale, setLocale } = useI18n()
const localePath = useLocalePath()

const allRecords = ref([])
const currentArticle = ref(null)
const isPbId = computed(() => /^[a-f0-9]{32}$/i.test(String(route.params.id || '')))
useSeoMeta({
  title: () => {
    if (!currentArticle.value) return t('seoMeta.title')
    const isEn = locale.value === 'en'
    const dynamicTitle = isEn 
      ? (currentArticle.value.title_en || currentArticle.value.title) 
      : currentArticle.value.title
    return `${dynamicTitle} | ${t('seoMeta.title')}`
  },
  description: () => t('seoMeta.description'),
  ogTitle: () => {
    if (!currentArticle.value) return t('seoMeta.title')
    const isEn = locale.value === 'en'
    const dynamicTitle = isEn
      ? (currentArticle.value.title_en || currentArticle.value.title)
      : currentArticle.value.title
    return `${dynamicTitle} | ${t('seoMeta.title')}`
  },
  ogDescription: () => t('seoMeta.description'),
  twitterTitle: () => {
    if (!currentArticle.value) return t('seoMeta.title')
    const isEn = locale.value === 'en'
    const dynamicTitle = isEn ? (currentArticle.value.title_en || currentArticle.value.title) : currentArticle.value.title
    return `${dynamicTitle} | ${t('seoMeta.title')}`
  },
  twitterDescription: () => t('seoMeta.description')
})

// 文章结构化数据
const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl || 'https://adsmarch.com').replace(/\/+$/, '')
const articleJsonLd = computed(() => {
  const article = currentArticle.value
  if (!article?.title) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    ...(article.shortdesc ? { description: article.shortdesc } : {}),
    ...(article.image ? { image: [article.image] } : {}),
    ...(article.datePublished
      ? { datePublished: article.datePublished, dateModified: article.datePublished }
      : {}),
    ...(article.author ? { author: { '@type': 'Person', name: article.author } } : {}),
    inLanguage: locale.value === 'en' ? 'en-US' : 'zh-CN',
    mainEntityOfPage: `${siteUrl}${route.path.replace(/\/+$/, '')}`,
    publisher: {
      '@type': 'Organization',
      name: '麦炽科技',
      alternateName: 'AdsMarch',
      url: `${siteUrl}/`,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.svg` }
    }
  }
})

useHead(() => ({
  script: articleJsonLd.value
    ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(articleJsonLd.value) }]
    : []
}))

const sanitizeRichContent = (html = '') => {
  if (!html) return ''

  return String(html).replace(
    /(<div\b[^>]*\bstyle\s*=\s*["'])([\s\S]*?)(["'][^>]*>)/gi,
    (_, prefix, styleVal, suffix) => {
      const cleanedStyle = styleVal
        .replace(/max-width\s*:\s*[^;]+;?/gi, 'max-width: none;')
        .replace(/padding\s*:\s*[^;]+;?/gi, 'padding: 0;')
        .replace(/padding-(top|right|bottom|left)\s*:\s*[^;]+;?/gi, '')
      return `${prefix}${cleanedStyle}${suffix}`
    }
  )
}

const initRichTextAccordions = async () => {
    await nextTick()
    const container = document.querySelector('.blog-rich-content')
    if (!container) return

    const headings = container.querySelectorAll('h1, h2')
    headings.forEach((heading, index) => {
        if (heading.dataset.injected) return
        heading.dataset.injected = 'true'

        const isFirst = index === 0
        if (!isFirst) {
            heading.classList.add('is-collapsed')
        }

        heading.className = `flex items-center justify-between cursor-pointer pt-[2rem] mt-[3rem] mb-[1.5rem] font-semibold text-[2rem] sm:text-[2.375rem] md:text-[3rem] xl:text-[3.5rem] leading-[1.2] ${!isFirst ? 'is-collapsed' : ''}`

        const iconWrapper = document.createElement('div')
        iconWrapper.className = "flex items-center justify-center shrink-0 ml-[1rem]"
        iconWrapper.innerHTML = `
            <svg class="icon-minus w-[1.5rem] h-[1.5rem] md:w-[2rem] md:h-[2rem] ${!isFirst ? 'hidden' : ''}" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M49 26.25V29.75H7V26.25H49Z" fill="currentColor"/>
            </svg>
            <svg class="icon-plus w-[1.5rem] h-[1.5rem] md:w-[2rem] md:h-[2rem] ${isFirst ? 'hidden' : ''}" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M29.75 7V26.696H49V30.196H29.75V49H26.25V30.196H7V26.696H26.25V7H29.75Z" fill="currentColor"/>
            </svg>
        `
        heading.appendChild(iconWrapper)

        if (!isFirst) {
            let sibling = heading.nextElementSibling
            while (sibling && sibling.tagName !== 'H1' && sibling.tagName !== 'H2') {
                sibling.style.display = 'none'
                sibling = sibling.nextElementSibling
            }
        }

        heading.onclick = () => {
            const isCollapsing = !heading.classList.contains('is-collapsed')
            heading.classList.toggle('is-collapsed', isCollapsing)

            iconWrapper.querySelector('.icon-minus').classList.toggle('hidden', isCollapsing)
            iconWrapper.querySelector('.icon-plus').classList.toggle('hidden', !isCollapsing)

            let nextSibling = heading.nextElementSibling
            while (nextSibling && nextSibling.tagName !== 'H1' && nextSibling.tagName !== 'H2') {
                nextSibling.style.display = isCollapsing ? 'none' : ''
                nextSibling = nextSibling.nextElementSibling
            }
        }
    })
}

watch([currentArticle, locale], async () => {
    await initRichTextAccordions()
})

// 服务端渲染时带出文章正文与结构化数据，保证爬虫与 AI 引擎能读到内容
const { data: articlePayload } = await useAsyncData(
    () => `article-${route.params.id}`,
    async () => {
    try {
        const targetIdOrSlug = route.params.id
        const collectionName = route.query.collection || 'blogs'

        const records = await $pb.collection(collectionName).getList(1, 200, {
            filter: 'status = "published"',
            sort: '-publish_date',
            requestKey: null
        })

        const rawCurrent = records.items.find(r => r.id === targetIdOrSlug || r.slug === targetIdOrSlug)

        // 浏览量只在浏览器端累加，避免服务端渲染重复计数
        if (import.meta.client && rawCurrent) {
            try {
                await $pb.collection(collectionName).update(rawCurrent.id, {
                    "views+": 1
                })
            } catch (err) {
            }
        }

        return { items: records.items, collectionName }
    } catch (e) {
        console.error('获取文章详情失败:', e)
        return null
    }
    },
    { watch: [() => route.params.id] }
)

// payload 映射成当前文章：SSR 与首屏水合一致，切换语言时重新映射
watch([articlePayload, locale], () => {
    const payload = articlePayload.value
    if (!payload) return

    allRecords.value = payload.items

    const targetIdOrSlug = route.params.id
    const rawCurrent = payload.items.find(r => r.id === targetIdOrSlug || r.slug === targetIdOrSlug)
    if (!rawCurrent) return

    const isEn = locale.value === 'en'
    const rawDate = rawCurrent.publish_date || rawCurrent.created
    const d = rawDate ? new Date(rawDate) : null
    const formattedDate = (d && !isNaN(d.getTime()))
        ? `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`
        : ''

    currentArticle.value = {
        id: rawCurrent.id,
        slug: rawCurrent.slug || '',
        date: formattedDate,
        category: rawCurrent.category || '',
        title: isEn && rawCurrent.title_en ? rawCurrent.title_en : (rawCurrent.title || ''),
        shortdesc: rawCurrent.shortdesc || '',
        shortdesc_en: rawCurrent.shortdesc_en || '',
        author: rawCurrent.author || '',
        author_en: rawCurrent.author_en || '',
        sections_zh: sanitizeRichContent(rawCurrent.sections_zh || ''),
        sections_en: sanitizeRichContent(rawCurrent.sections_en || ''),
        // 结构化数据用字段
        datePublished: (d && !isNaN(d.getTime())) ? d.toISOString() : '',
        image: rawCurrent.cover_image
            ? `https://admins.adsmarch.cn/api/files/${rawCurrent.collectionId || payload.collectionName}/${rawCurrent.id}/${rawCurrent.cover_image}`
            : '',
        reportFileUrl: rawCurrent.report_file
            ? `https://admins.adsmarch.cn/api/files/${rawCurrent.collectionId || payload.collectionName}/${rawCurrent.id}/${rawCurrent.report_file}`
            : ''
    }
}, { immediate: true })

const visibleList = computed(() => {
    if (!currentArticle.value) return []
    const targetIdOrSlug = route.params.id
    const mappedList = allRecords.value.map(r => {
        const isEn = locale.value === 'en'
        const rawDate = r.publish_date || r.created
        const d = rawDate ? new Date(rawDate) : null
        return {
            id: r.id,
            slug: r.slug || '',
            date: (d && !isNaN(d.getTime())) ? `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}` : '',
            category: r.category || '',
            category_zh: r.category_zh || '',
            title: isEn && r.title_en ? r.title_en : (r.title || ''),
            shortdesc: isEn && r.shortdesc_en ? r.shortdesc_en : (r.shortdesc || ''),
            image: r.cover_image ? `https://api.adsmarch.bot.cd/api/files/${r.collectionId || route.query.collection || 'blogs'}/${r.id}/${r.cover_image}` : ''
        }
    })

    const otherArticles = mappedList.filter(item => item.id !== targetIdOrSlug && item.slug !== targetIdOrSlug)
    
    if (currentArticle.value.category) {
        const sameCategoryList = otherArticles.filter(item => item.category === currentArticle.value.category)
        const diffCategoryList = otherArticles.filter(item => item.category !== currentArticle.value.category)
        return [...sameCategoryList, ...diffCategoryList].slice(0, 3)
    } else {
        return otherArticles.slice(0, 3)
    }
})

const router = useRouter()

function goBack() {
    if (window.history.length > 1) {
        router.back()
    } else {
        router.push('/')
    }
}
</script>

<style scoped>
.blog-overview :deep(ul),
.blog-rich-content :deep(ul) {
    list-style: none;
    padding-left: 0;
    margin: 1rem 0;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}
.blog-rich-content :deep(div) {
  max-width: none !important;
  padding: 0 !important;
}

.blog-overview :deep(li),
.blog-rich-content :deep(li) {
    position: relative;
    padding-left: 1.5rem;
}

.blog-overview :deep(li::before),
.blog-rich-content :deep(li::before) {
    content: '';
    position: absolute;
    left: 0;
    top: 0.65em;
    width: 0.5rem;
    height: 0.5rem;
    background-color: #0043FF;
    border-radius: 2px;
}

.blog-rich-content :deep(p) {
    margin-bottom: 2rem;
}

.blog-rich-content :deep(img) {
    width: 100%;
    border-radius: 0.5rem;
    margin: 2rem 0;
    border: 1px solid #D9DDE8;
}
</style>
