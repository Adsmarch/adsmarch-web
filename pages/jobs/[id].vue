<template>
    <div class="relative w-full px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] mt-[3.5rem] md:mt-[7.5rem] mb-[3.5rem] md:mb-[7.5rem] mx-auto text-[#131416] bg-white max-w-site">
        <button @click="$router.back()" class="inline-flex items-center gap-[0.625rem] text-[1rem] md:text-[1.25rem] text-[#7D86A1] hover:text-[#0043FF] transition-colors mb-[2rem] md:mb-[4rem] cursor-pointer">
            <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.00792897 6.0069L3.45614 12L6 12L2.54781 6L6 -2.62268e-07L3.45614 -1.51073e-07L0.00792897 5.9931L0 5.9931L0.00395105 6L0 6.0069L0.00792897 6.0069Z" fill="#7D86A1"/>
            </svg>
            <span>{{ $t('jobs.backToList') }}</span>
        </button>

        <div v-if="isLoading" class="space-y-6 animate-pulse">
            <div class="h-10 bg-[#E5E7EB] rounded w-3/4"></div>
            <div class="h-4 bg-[#F3F4F6] rounded w-1/4"></div>
            <div class="h-40 bg-[#F9FAFB] rounded"></div>
        </div>

        <template v-else-if="career">
            <div class="pb-[2rem] mb-[2rem] md:pb-[4rem] md:mb-[4rem] border-b border-[#D9DDE8]">
                <h1 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2] text-[#131416] mb-[1rem] md:mb-[2rem]">
                    {{ career.title }}
                </h1>
                <p class="text-[1.125rem] md:text-[1.5rem] xl:text-[2rem] leading-[1.2] text-[#7D86A1]">
                    {{ career.type }} <span class="mx-1">|</span> {{ Array.isArray(career.city) ? career.city.join('/') : career.city }}
                </p>
            </div>

            <div class="jobs_description mb-[2rem] md:mb-[4rem] text-[#454C5F] leading-[1.5] md:text-[1.5rem] text-[1rem] prose max-w-none" v-html="career.description"></div>
            <NuxtLink 
                :to="localePath(`/resume?jobId=${career.id}`)"
                class="inline-flex items-center justify-center md:px-[3rem] md:py-[1rem] bg-[#0043FF] text-white font-semibold md:text-[1.25rem] rounded-[0.25rem] hover:bg-[#103C93] transition-colors md:min-w-[17.5rem] md:h-[4rem] gap-[0.5rem] min-w-[12.5rem] h-[2.5rem] px-[2.5rem] text-[0.875rem]"
            >
                <span>{{ $t('jobs.apply') }}</span>
                <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-[0.25rem] h-[0.5rem] md:w-[0.375rem] md:h-[0.75rem]">
                    <path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"/>
                </svg>
            </NuxtLink>
        </template>
        <ContactSection />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useI18n, useLocalePath } from '#imports'
import ContactSection from '~/components/careers/ContactSection.vue';

const route = useRoute()
const { locale , t } = useI18n()
const localePath = useLocalePath()
const { $pb } = useNuxtApp()

const career = ref(null)
const isLoading = ref(true)
useSeoMeta({
  title: () => {
    if (!career.value) return t('seoMeta.title')
    const isEn = locale.value === 'en'
    const currentTitle = isEn 
      ? (career.value.title_en || career.value.title) 
      : career.value.title
      
    return currentTitle 
      ? `${currentTitle} | ${t('seoMeta.title')}` 
      : t('seoMeta.title')
  },
  description: () => t('seoMeta.description'),
  ogTitle: () => {
    if (!career.value) return t('seoMeta.title')
    const isEn = locale.value === 'en'
    const currentTitle = isEn
      ? (career.value.title_en || career.value.title)
      : career.value.title
    return currentTitle
      ? `${currentTitle} | ${t('seoMeta.title')}`
      : t('seoMeta.title')
  },
  ogDescription: () => t('seoMeta.description'),
  twitterTitle: () => {
    if (!career.value) return t('seoMeta.title')
    const isEn = locale.value === 'en'
    const currentTitle = isEn ? (career.value.title_en || career.value.title) : career.value.title
    return currentTitle ? `${currentTitle} | ${t('seoMeta.title')}` : t('seoMeta.title')
  },
  twitterDescription: () => t('seoMeta.description')
})

const fetchDetail = async () => {
    isLoading.value = true
    try {
        const record = await $pb.collection('jobs').getOne(route.params.id)
        
        const isEn = locale.value === 'en' || route.path.startsWith('/en')

        const typeValue = isEn ? (record.type_en || record.type) : record.type

        let rawCity = isEn ? (record.city_en || record.city) : record.city

        career.value = {
            id: record.id || '',
            title: isEn ? (record.job_title_en || record.job_title) : record.job_title,
            type: typeValue || '',
            city: rawCity || [],
            description: isEn ? (record.description_en || record.description) : record.description,
            submissionLink: record.submission_link || ''
        }

       if (typeof window !== 'undefined' && career.value) {
        const isEn = locale.value === 'en'
        const currentTitle = isEn 
        ? (career.value.title_en || career.value.title) 
        : career.value.title

        if (currentTitle) {
            document.title = `${currentTitle} | ${t('seoMeta.title')}`
        }
        
        let metaDesc = document.querySelector('meta[name="description"]')
        if (metaDesc) {
            metaDesc.setAttribute('content', t('seoMeta.description'))
        }
    }
    } catch (error) {
        console.error('获取职位详情失败:', error)
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    fetchDetail()
})
</script>
<style scoped>
.jobs_description :deep(h1){
    font-size: 2.5rem;
    font-weight: 600;
    line-height: 120%;
    color: #131416;
    margin: 4rem 0 2rem;
}
.jobs_description :deep(h1):first-child{
    margin-top: 0;
}
.jobs_description :deep(ul) {
    list-style: none;
    padding-left: 0;
    margin: 1rem 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.jobs_description :deep(li) {
    position: relative;
    padding-left: 1.5rem;
}

.jobs_description :deep(li::before) {
    content: '';
    position: absolute;
    left: 0;
    top: 0.65em;
    width: 0.5rem;
    height: 0.5rem;
    background-color: #0043FF;
    border-radius: 2px;
}
@media screen and (max-width: 768px) {
    .jobs_description :deep(h1){
        font-size: 1.75rem;
        margin: 2rem 0  1rem;
    }
    .jobs_description :deep(h1):first-child{
        margin-top: 0;
    }
    .jobs_description :deep(ul) {
        gap: 0.5rem;
    }
    .jobs_description :deep(li::before) {
        content: '';
        position: absolute;
        left: 0;
        top: 0.65em;
        width: 0.25rem;
        height: 0.25rem;
        background-color: #0043FF;
        border-radius: 2px;
    }
    .jobs_description :deep(li) {
        position: relative;
        padding-left: 0.75rem;
    }
}
</style>