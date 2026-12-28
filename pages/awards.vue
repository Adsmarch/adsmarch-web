<template>
    <div class="bg-black w-full">
      <div class="text-white px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] pb-[4rem] md:pb-[3rem] lg:pb-[4rem] xl:pb-[5rem] 2xl:pb-[6rem] 3xl:pb-[7.5rem] m-auto max-w-site">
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

