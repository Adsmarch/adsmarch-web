<template>
    <div class="pt-[1.75rem] md:pt-[3rem] lg:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem]">
        <div 
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
            class="flex items-center justify-between mb-[2rem] md:mb-[2.375rem] lg:mb-[2.625rem] xl:mb-[3rem] 2xl:mb-[3.25rem] 3xl:mb-[4rem]"
        >
            <div class="flex items-start md:gap-[1.5rem] gap-[0.75rem]">
                <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
                    {{ $t('awards.industry.title') }}
                </h2>
            </div>

            <div class="flex items-center gap-[0.5rem] md:gap-[0.75rem]">
                <button type="button" :aria-label="$t('awards.industry.prev')" @click="slidePrev"
                    class="w-[2.5rem] h-[2.5rem] md:w-[4rem] md:h-[4rem] rounded-[0.25rem] bg-[#26282C] flex items-center justify-center text-[#7D86A1] hover:bg-[#33363B] transition-colors duration-300 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <rect width="64" height="64" rx="4" class="fill-[#131416] group-hover:fill-[#103C93] transition-colors duration-200"/>
                        <path
                            d="M20.2679 30.7622H48L47.9646 33.2021H20.2351L27.0324 40H23.9912L16 32.0174L24.0265 24H26.997L20.2679 30.7622Z"
                            fill="#7D86A1" />
                    </svg>
                </button>
                <button type="button" :aria-label="$t('awards.industry.next')" @click="slideNext"
                    class="w-[2.5rem] h-[2.5rem] md:w-[4rem] md:h-[4rem] rounded-[0.25rem] bg-[#0043FF] flex items-center justify-center text-white hover:bg-[#103C93] transition-colors duration-300 group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <rect width="64" height="64" rx="4" class="fill-[#0043FF] group-hover:fill-[#103C93] transition-colors duration-200"/>
                        <path
                            d="M44.7321 30.7622H17L17.0354 33.2021H44.7649L37.9676 40H41.0088L49 32.0174L40.9735 24H38.003L44.7321 30.7622Z"
                            fill="white" />
                    </svg>
                </button>
            </div>
        </div>

        <div v-if="isLoading" class="w-full">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-[1rem]">
                <div v-for="i in 2" :key="i" class="rounded-[0.25rem] bg-[#1A1B1E] p-[1.25rem] md:p-[2rem] animate-pulse">
                    <div class="w-full aspect-[16/9] bg-[#26282C] rounded-[0.25rem] mb-[1.25rem]"></div>
                    <div class="w-8 h-4 bg-[#26282C] rounded mb-[1.5rem]"></div>
                    <div class="w-3/4 h-8 bg-[#26282C] rounded"></div>
                </div>
            </div>
        </div>

        <div 
            v-else
            v-motion
            :initial="{ opacity: 0, y: 40 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, delay: 200, ease: 'easeOut' } }"
            class="w-full"
        >
            <Swiper 
                :modules="[SwiperPagination, SwiperAutoplay]" 
                :space-between="$rs(12)" 
                :loop="true" 
                :speed="600"
                :autoplay="{
                    delay: 5000,
                    disableOnInteraction: false
                }"
                :pagination="{
                    el: '.industry-pagination',
                    clickable: true
                }"
                :breakpoints="{ 0: { slidesPerView: 1, spaceBetween: $rs(24) }, 768: { slidesPerView: 2.1, spaceBetween: $rs(16) } }"
                @swiper="onSwiper" 
                class="w-full"
            >
                <SwiperSlide v-for="(item, index) in recognitions" :key="item.id || index">
                    <div class="h-full rounded-[0.25rem] overflow-hidden bg-[#1A1B1E] flex flex-col">
                        <img :src="item.image" :alt="item.desc" class="w-full aspect-[16/9] object-cover" loading="lazy" />
                        <div class="px-[1rem] py-[1.25rem] md:px-[1.5rem] md:py-[1.875rem] xl:px-[2rem] xl:py-[2.5rem] flex flex-col">
                            <span class="text-[#0043FF] text-[1.5rem] md:text-[1rem] lg:text-[1.3325rem] xl:text-[1.6669rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-[600] leading-[1.2] mt-[1.5rem] md:mb-[0.75rem] mb-[0.5rem]">
                                {{ item.year }}
                            </span>
                            <p class="text-white text-[1.125rem] md:text-[1.5rem] xl:text-[2rem] font-[600] leading-[1.2]">
                                {{ item.desc }}
                            </p>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>

        <div class="industry-pagination flex items-center justify-center gap-[0.5rem] md:gap-[0.75rem] mt-[2rem] md:mt-[4rem]"></div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from '#imports'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/scrollbar'
import 'swiper/css/pagination'

import defaultRecognitionImg from '@/assets/image/recognition-1.png'

let swiperInstance = null
function onSwiper(swiper) {
    swiperInstance = swiper
}
function slidePrev() {
    swiperInstance?.slidePrev()
}
function slideNext() {
    swiperInstance?.slideNext()
}

const rawList = ref([])
const isLoading = ref(true)
const { locale } = useI18n()
const { $pb } = useNuxtApp()

const fetchRecognitions = async () => {
    isLoading.value = true
    try {
        const records = await $pb.collection('industry_recognition').getFullList({
            sort: '+created',
        })
        rawList.value = records || []
    } catch (error) {
        console.error('获取行业认可数据失败:', error)
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    fetchRecognitions()
})

const recognitions = computed(() => {
    const isEn = locale.value === 'en'
    return rawList.value.map(item => {
        const name = isEn ? (item.certificate_name_en || item.certificate_name) : item.certificate_name

        let imageUrl = defaultRecognitionImg
        if (item.image) {
            const baseUrl = $pb.baseUrl || ''
            imageUrl = `${baseUrl}/api/files/${item.collectionId || 'industry_recognition'}/${item.id}/${item.image}`
        }

        return {
            id: item.id,
            year: item.time,
            desc: name,
            image: imageUrl
        }
    })
})
</script>

<style scoped>
:deep(.industry-pagination .swiper-pagination-bullet) {
    width: 0.75rem;
    height: 0.75rem;
    background-color: #454C5F;
    border-radius: 0.25rem;
    opacity: 1;
    transition: all 0.3s ease;
    cursor: pointer;
    margin: 0 !important;
}

:deep(.industry-pagination .swiper-pagination-bullet-active) {
    background-color: #0043FF;
}

@media screen and (max-width: 768px) {
    :deep(.industry-pagination .swiper-pagination-bullet) {
        width: 0.375rem;
        height: 0.375rem;
        border-radius: 2px;
        background: #454C5F;
        opacity: 1;
        transition: background 0.3s;
    }

    :deep(.industry-pagination .swiper-pagination-bullet-active) {
        background: #0043FF;
    }
}
</style>