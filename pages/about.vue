<template>
    <div class="bg-black text-white w-full about-page">
        <div class="max-w-site mx-auto">
            <AboutTopSwiper :data="aboutData" :loading="loading" />
            <DevelopmentSwiper :data="aboutData" :loading="loading" />
            <LeaderTeam />
            <BottomVideo />
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AboutTopSwiper from '@/components/about-us/aboutTopSwiper.vue'
import BottomVideo from '~/components/about-us/bottom-video.vue'
import DevelopmentSwiper from '~/components/about-us/developmentSwiper.vue'
import LeaderTeam from '~/components/about-us/leader-team.vue'

const { $pb } = useNuxtApp()
const loading = ref(true)
const aboutData = ref({})
const { t } = useI18n()

useSeoMeta({
  title: () => t('seoMeta.about_title'),
  description: () => t('seoMeta.description'),

  ogTitle: () => t('seoMeta.about_title'),
  ogDescription: () => t('seoMeta.description'),

  twitterTitle: () => t('seoMeta.about_title'),
  twitterDescription: () => t('seoMeta.description'),
})

// 用 useAsyncData 让服务端渲染时带上内容，便于搜索引擎与 AI 爬虫抓取
const { data: aboutPayload } = await useAsyncData('about-page', async () => {
    try {
        const records = await $pb.collection('about_us').getList(1, 1, {
            requestKey: null 
        })
        return records.items[0] || null
    } catch (e) {
        console.error('获取 about_us 失败:', e)
        return null
    }
})

// payload 映射到页面状态，保证 SSR 与首屏水合一致
watch(aboutPayload, (value) => {
    aboutData.value = value || {}
    loading.value = false
}, { immediate: true })
</script>
<style scoped>
/* 轮播图用 .full-bleed 破框到 100vw，会比可用宽度多出滚动条那几像素，这里裁掉避免横向滚动 */
.about-page {
  overflow-x: clip;
}
</style>