<template>
    <div class="bg-white text-[#131416] px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] pb-[4rem] md:pb-[3rem] lg:pb-[4rem] xl:pb-[5rem] 2xl:pb-[6rem] 3xl:pb-[7.5rem] m-auto overflow-hidden max-w-site">
        <Join />
        <Life />
        <EmployeeQuotes />
        <RecruitItem />
        <ContactSection />
    </div>
</template>

<script setup>
import Join from '~/components/careers/Join.vue';
import Life from '~/components/careers/Life.vue';
import EmployeeQuotes from '~/components/careers/EmployeeQuotes.vue';
import RecruitItem from '~/components/careers/RecruitItem.vue';
import ContactSection from '~/components/careers/ContactSection.vue';
const { t } = useI18n()

useSeoMeta({
  title: () => t('careers.join.title'),
  description: () => t('careers.join.desc'),
  ogTitle: () => t('careers.join.title'),
  ogDescription: () => t('careers.join.desc'),
  twitterTitle: () => t('careers.join.title'),
  twitterDescription: () => t('careers.join.desc')
})
</script>
<style scoped></style>