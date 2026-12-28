<template>
    <div class="text-[#131416] w-full px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] m-auto max-w-site">
        <ResumeForm />
    </div>
</template>

<script setup>
import ResumeForm from '~/components/resume/resume-form.vue';
const { t } = useI18n()
useSeoMeta({
  title: () => `${t('resume.title')} | ${t('seoMeta.title')}`,
  description: () => t('seoMeta.description'),
  ogTitle: () => `${t('resume.title')} | ${t('seoMeta.title')}`,
  ogDescription: () => t('seoMeta.description'),
  twitterTitle: () => `${t('resume.title')} | ${t('seoMeta.title')}`,
  twitterDescription: () => t('seoMeta.description'),
  // 简历投递页不进索引
  robots: 'noindex, follow'
})
</script>
<style scoped></style>
