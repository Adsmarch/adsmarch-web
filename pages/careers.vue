<template>
    <div class="bg-white text-[#131416] px-[15px] md:px-[40px] xl:px-[120px] pb-[64px] md:pb-[120px] m-auto overflow-hidden max-w-site">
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