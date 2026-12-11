<template>
    <div class="bg-black w-full">
      <div class="text-white px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px] pb-[64px] md:pb-[48px] lg:pb-[64px] xl:pb-[80px] 2xl:pb-[96px] 3xl:pb-[120px] m-auto max-w-site">
        <Honors />
        <!-- <IndustryRecognition /> -->
      </div>
    </div>
</template>

<script setup>
import Honors from '~/components/awards-honors/honors.vue';
// import IndustryRecognition from '~/components/awards-honors/industry-recognition.vue';
const { t } = useI18n()

useSeoMeta({
  title: () => t('seoMeta.awards_title'),
  description: () => t('seoMeta.description'),
  ogTitle: () => t('seoMeta.awards_title'),
  ogDescription: () => t('seoMeta.description'),
  twitterTitle: () => t('seoMeta.awards_title'),
  twitterDescription: () => t('seoMeta.description')
})

</script>
<style scoped></style>

