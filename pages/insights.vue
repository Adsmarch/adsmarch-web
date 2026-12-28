<template>
  <div class="bg-[#000] w-full">
    <div class="px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] m-auto text-white max-w-site mx-auto">
      <InsightFilter />
    </div>
  </div>
</template>

<script setup>
import InsightFilter from '~/components/insight-research/insight-filter.vue';
const { t } = useI18n()

useSeoMeta({
  title: () => t('seoMeta.insights_title'),
  description: () => t('seoMeta.description'),
  ogTitle: () => t('seoMeta.insights_title'),
  ogDescription: () => t('seoMeta.description'),
  twitterTitle: () => t('seoMeta.insights_title'),
  twitterDescription: () => t('seoMeta.description')
})
</script>
<style scoped></style>