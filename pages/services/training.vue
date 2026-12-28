<template>
  <div class="bg-black text-white min-h-screen">
    <AppBanner 
      v-if="pageData.title || bannerLoading"
      :data="pageData" 
      :iconUrl="bannerIconUrl" 
      :loading="bannerLoading" 
    />

    <AppServiceSwiper 
      v-if="(serviceItems && serviceItems.length > 0) || itemsLoading"
      :items="serviceItems" 
      :loading="itemsLoading" 
    />

    <TrainingSystem 
      :items="trainingItems" 
      :loading="trainingLoading" 
    />
    <TrainingCourse 
      :items="trainingCourseItems" 
      :loading="trainingCourseLoading" 
    />

    <CaseStudySection 
      v-if="(caseList && caseList.length > 0) || casesLoading"
      :cases="caseList" 
      :sectionTitle="pageData.cases_section_name"
      :loading="casesLoading" 
    />
    <AppContactUs slug="training" />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from '#imports'
import PocketBase from 'pocketbase'
const { t, locale } = useI18n()

import AppBanner from '@/components/services/AppBanner.vue'
import AppServiceSwiper from '@/components/services/AppServiceSwiper.vue'
import TrainingSystem from '@/components/services/TrainingSystem.vue'
import CaseStudySection from '@/components/services/CaseStudySection.vue'
import AppContactUs from '@/components/services/AppContactUs.vue'
import TrainingCourse from '@/components/services/TrainingCourse.vue'

const route = useRoute()
const pb = new PocketBase('https://admins.adsmarch.cn')

const bannerLoading = ref(true)
const itemsLoading = ref(true)
const casesLoading = ref(true)
const trainingLoading = ref(true)
const trainingCourseLoading = ref(true)

const pageData = ref({})
const bannerIconUrl = ref('')
const serviceItems = ref([])
const caseList = ref([])
const trainingItems = ref([])
const trainingCourseItems = ref([])

const currentSlug = ref('training')

useSeoMeta({
  title: () => {
    const isEn = locale.value === 'en'
    const currentTitle = isEn 
      ? (pageData.value.title_en || pageData.value.title) 
      : pageData.value.title
      
    return currentTitle ? `${currentTitle} | ${t('seoMeta.title')}` : t('seoMeta.title')
  },
  ogTitle: () => {
    const isEn = locale.value === 'en'
    const currentTitle = isEn ? (pageData.value.title_en || pageData.value.title) : pageData.value.title
    return currentTitle ? `${currentTitle} | ${t('seoMeta.title')}` : t('seoMeta.title')
  },
  description: () => {
    const isEn = locale.value === 'en'
    const currentSubtitle = isEn 
      ? (pageData.value.subtitle_en || pageData.value.subtitle) 
      : pageData.value.subtitle
      
    return currentSubtitle || t('seoMeta.description')
  },
  ogDescription: () => {
    const isEn = locale.value === 'en'
    const currentSubtitle = isEn ? (pageData.value.subtitle_en || pageData.value.subtitle) : pageData.value.subtitle
    return currentSubtitle || t('seoMeta.description')
  },
  twitterTitle: () => {
    const isEn = locale.value === 'en'
    const currentTitle = isEn ? (pageData.value.title_en || pageData.value.title) : pageData.value.title
    return currentTitle ? `${currentTitle} | ${t('seoMeta.title')}` : t('seoMeta.title')
  },
  twitterDescription: () => {
    const isEn = locale.value === 'en'
    const currentSubtitle = isEn ? (pageData.value.subtitle_en || pageData.value.subtitle) : pageData.value.subtitle
    return currentSubtitle || t('seoMeta.description')
  }
})

// 培训服务结构化数据
const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl || 'https://adsmarch.com').replace(/\/+$/, '')
const serviceJsonLd = computed(() => {
  const isEn = locale.value === 'en'
  const name = isEn ? (pageData.value.title_en || pageData.value.title) : pageData.value.title
  if (!name) return null
  const description = isEn
    ? (pageData.value.subtitle_en || pageData.value.subtitle)
    : pageData.value.subtitle

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    ...(description ? { description } : {}),
    serviceType: name,
    provider: {
      '@type': 'Organization',
      name: '麦炽科技',
      alternateName: 'AdsMarch',
      url: `${siteUrl}/`
    },
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    url: `${siteUrl}${route.path.replace(/\/+$/, '')}`
  }
})

useHead(() => ({
  script: serviceJsonLd.value
    ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(serviceJsonLd.value) }]
    : []
}))

// 拉取培训页数据并返回快照，SSR 与客户端共用同一份 payload
const fetchPageData = async () => {
  try {
    const record = await pb.collection('service_main').getFirstListItem('slug="training"', {
      expand: 'icon,items,cases,partners'
    })

    let iconUrl = ''
    if (record) {
      if (record.expand?.icon && record.expand.icon.media_file) {
        iconUrl = pb.files.getURL(record.expand.icon, record.expand.icon.media_file)
      } else if (record.icon && typeof record.icon === 'string') {
        iconUrl = pb.files.getURL(record, record.icon)
      }
    }

    const trainingRecords = await pb.collection('service_training').getFullList({
      sort: 'created', 
      requestKey: null
    })

    const trainingCourseRecords = await pb.collection('service_course_system').getFullList({
      sort: 'created', 
      requestKey: null
    })

    return {
      record: record || {},
      iconUrl,
      items: (record?.expand?.items || []).map(item => ({
        ...item,
        image: (item.image && typeof item.image === 'string') ? pb.files.getURL(item, item.image) : ''
      })),
      cases: (record?.expand?.cases || []).map(c => ({
        ...c,
        coverImage: (c.cover_image && typeof c.cover_image === 'string') ? pb.files.getURL(c, c.cover_image) : '',
        videoUrl: (c.has_video && c.video && typeof c.video === 'string') ? pb.files.getURL(c, c.video) : '',
        titleLogo: (c.title_logo && typeof c.title_logo === 'string') ? pb.files.getURL(c, c.title_logo) : ''
      })),
      trainingItems: trainingRecords || [],
      trainingCourseItems: trainingCourseRecords || []
    }
  } catch (err) {
    if (err?.status !== 404) {
      console.warn('获取页面数据提示:', err?.message || err)
    }
    return null
  }
}

// 服务端渲染时带出培训内容
const { data: pagePayload } = await useAsyncData('service-training', fetchPageData)

// payload 映射到页面状态，保证 SSR 与首屏水合一致
watch(pagePayload, (payload) => {
  pageData.value = payload?.record || {}
  bannerIconUrl.value = payload?.iconUrl || ''
  serviceItems.value = payload?.items || []
  caseList.value = payload?.cases || []
  trainingItems.value = payload?.trainingItems || []
  trainingCourseItems.value = payload?.trainingCourseItems || []

  bannerLoading.value = false
  itemsLoading.value = false
  casesLoading.value = false
  trainingLoading.value = false
  trainingCourseLoading.value = false
}, { immediate: true })
</script>
<style scoped></style>
