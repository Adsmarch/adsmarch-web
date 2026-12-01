<template>
  <LegalContent
    :loading="pending"
    :title="pageTitle"
    :content="pageContent"
  />
</template>

<script setup>
import { computed } from 'vue'
import LegalContent from '~/components/common/LegalContent.vue'

const { $pb } = useNuxtApp()
const { t, locale } = useI18n()

const { data: pageData, pending } = await useAsyncData(
  'privacy-policy',
  async () => {
    try {
      const result = await $pb.collection('privacy_policy').getList(1, 1, { requestKey: null })
      return result.items[0] || null
    } catch (e) {
      console.error('获取隐私政策失败:', e)
      return null
    }
  }
)

const pageTitle = computed(() => {
  const isEn = locale.value === 'en'
  const data = pageData.value
  return (isEn ? (data?.title_en || data?.title) : data?.title) || (isEn ? 'Privacy Policy' : '隐私政策')
})

const pageContent = computed(() => {
  const isEn = locale.value === 'en'
  const data = pageData.value
  return isEn ? (data?.content_en || data?.content || '') : (data?.content || '')
})

useSeoMeta({
  title: () => t('seoMeta.title'),
  description: () => t('seoMeta.description'),
  ogTitle: () => t('seoMeta.title'),
  ogDescription: () => t('seoMeta.description'),
  twitterTitle: () => t('seoMeta.title'),
  twitterDescription: () => t('seoMeta.description')
})
</script>
