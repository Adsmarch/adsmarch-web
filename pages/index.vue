<template>
  <div class="bg-black">
    <HomeBanner />
    <HomeSwiper />
    <HomeSocialMedia />
    <HomeGlobalAcclaim />
  </div>
</template>
<script setup>
const { t } = useI18n()
useSeoMeta({
  title: () => t('seoMeta.title'),
  description: () => t('seoMeta.description'),
  ogTitle: () => t('seoMeta.title'),
  ogDescription: () => t('seoMeta.description'),
  twitterTitle: () => t('seoMeta.title'),
  twitterDescription: () => t('seoMeta.description')
})
</script>
<style scoped></style>