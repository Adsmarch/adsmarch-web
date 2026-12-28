<template>
    <div class="bg-black w-full">
      <div class="max-w-site m-auto px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] text-white">
        <ContactUs />
      </div>
    </div>
</template>

<script setup>
import ContactUs from '~/components/contact-us.vue';
const { t } = useI18n()

useSeoMeta({
  title: () => t('seoMeta.contact_title'),
  description: () => t('contact.subtitle'),
  ogTitle: () => t('seoMeta.contact_title'),
  ogDescription: () => t('contact.subtitle'),
  twitterTitle: () => t('seoMeta.contact_title'),
  twitterDescription: () => t('contact.subtitle')
})
</script>
<style scoped></style>
