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
const pb = new PocketBase('https://api.adsmarch.bot.cd')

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

const fetchPageData = async () => {
  bannerLoading.value = true
  itemsLoading.value = true
  casesLoading.value = true
  trainingLoading.value = true
  trainingCourseLoading.value = true

  pageData.value = {}
  bannerIconUrl.value = ''
  serviceItems.value = []
  caseList.value = []
  trainingItems.value = []
  trainingCourseItems.value = []

  try {
    const record = await pb.collection('service_main').getFirstListItem('slug="training"', {
      expand: 'icon,items,cases,partners'
    })

    if (record) {
      pageData.value = record

      if (typeof window !== 'undefined') {
      const isEn = locale.value === 'en'
      const recordTitle = isEn ? (record.title_en || record.title) : record.title
      const recordSubtitle = isEn ? (record.subtitle_en || record.subtitle) : record.subtitle

      if (recordTitle) {
        document.title = `${recordTitle} | ${t('seoMeta.title')}`
      }
      
      let metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) {
        metaDesc.setAttribute('content', recordSubtitle || t('seoMeta.description'))
      }
    }

      if (record.expand?.icon && record.expand.icon.media_file) {
        bannerIconUrl.value = pb.files.getURL(record.expand.icon, record.expand.icon.media_file)
      } else if (record.icon && typeof record.icon === 'string') {
        bannerIconUrl.value = pb.files.getURL(record, record.icon)
      }

      if (record.expand?.items) {
        serviceItems.value = record.expand.items.map(item => ({
          ...item,
          image: (item.image && typeof item.image === 'string') ? pb.files.getURL(item, item.image) : ''
        }))
      }

      if (record.expand?.cases) {
        caseList.value = record.expand.cases.map(c => ({
          ...c,
          coverImage: (c.cover_image && typeof c.cover_image === 'string') ? pb.files.getURL(c, c.cover_image) : '',
          videoUrl: (c.has_video && c.video && typeof c.video === 'string') ? pb.files.getURL(c, c.video) : '',
          titleLogo: (c.title_logo && typeof c.title_logo === 'string') ? pb.files.getURL(c, c.title_logo) : ''
        }))
      }
    }

    const trainingRecords = await pb.collection('service_training').getFullList({
      sort: 'created', 
      requestKey: null
    })
    trainingItems.value = trainingRecords || []

    const trainingCourseRecords = await pb.collection('service_course_system').getFullList({
      sort: 'created', 
      requestKey: null
    })
    trainingCourseItems.value = trainingCourseRecords || []

  } catch (err) {
    if (err?.status !== 404) {
      console.warn('获取页面数据提示:', err?.message || err)
    }
  } finally {
    bannerLoading.value = false
    itemsLoading.value = false
    casesLoading.value = false
    trainingLoading.value = false 
    trainingCourseLoading.value = false
  }
}

watch(() => route.params.slug, () => {
  fetchPageData()
})

onMounted(() => {
  fetchPageData()
})
</script>
<style scoped></style>