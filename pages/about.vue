<template>
    <div class="bg-black text-white w-full">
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

onMounted(async () => {
    try {
        const records = await $pb.collection('about_us').getList(1, 1, {
            requestKey: null 
        })
        if (records.items.length > 0) {
            aboutData.value = records.items[0]
        }
    } catch (e) {
        console.error('获取 about_us 失败:', e)
    } finally {
        loading.value = false
    }
})
</script>
<style scoped></style>