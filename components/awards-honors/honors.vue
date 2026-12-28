<template>
    <div class="pt-[3.5rem] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] pb-[1.75rem] md:pb-[0px]">
        <div 
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
            class="flex items-start md:gap-[1.5rem] gap-[0.75rem] mb-[2rem] md:mb-[2.375rem] lg:mb-[2.625rem] xl:mb-[3rem] 2xl:mb-[3.25rem] 3xl:mb-[4rem]"
        >
            <h1 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
                {{ $t('awards.honors.title') }}
            </h1>
        </div>
        <div v-if="isLoading" class="w-full">
            <div class="hidden md:flex flex-col md:flex-row md:items-start gap-[1.5rem] lg:gap-[5rem]">
                <div class="w-[42%] lg:w-[45%] shrink-0 h-[28.125rem] bg-[#1f2229] rounded-[0.5rem] animate-pulse"></div>
                <div class="flex-1 grid md:grid-cols-1 xl:grid-cols-2 md:gap-[1.5rem]">
                    <div v-for="i in 4" :key="i" class="h-[15.625rem] bg-[#1f2229] border-t border-[#26282C] p-[1.5rem] flex flex-col justify-between animate-pulse rounded-[0.25rem]">
                        <div class="w-8 h-4 bg-[#2a2e39] rounded"></div>
                        <div class="space-y-3">
                            <div class="w-16 h-6 bg-[#2a2e39] rounded"></div>
                            <div class="w-full h-5 bg-[#2a2e39] rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="md:hidden">
                <div class="w-full h-[13.75rem] bg-[#1f2229] rounded-[0.5rem] mb-[2rem] animate-pulse"></div>
                <div class="h-[12.5rem] bg-[#1f2229] rounded-[0.5rem] animate-pulse p-[1.25rem] flex flex-col justify-between">
                    <div class="w-8 h-4 bg-[#2a2e39] rounded"></div>
                    <div class="space-y-3">
                        <div class="w-16 h-6 bg-[#2a2e39] rounded"></div>
                        <div class="w-full h-5 bg-[#2a2e39] rounded"></div>
                    </div>
                </div>
            </div>
        </div>

        <template v-else>
            <div 
                v-motion
                :initial="{ opacity: 0, y: 40 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, delay: 150, ease: 'easeOut' } }"
                class="hidden md:flex flex-col md:flex-row md:items-start gap-[1.5rem] lg:gap-[5rem] relative"
            >
               <div class="w-[42%] lg:w-[45%] shrink-0 sticky top-[7.5rem] rounded-[0.25rem] md:rounded-[0.5rem] overflow-hidden bg-[#131416]">
                    <div class="relative w-full">
                        <img 
                            v-for="(item, index) in awards" 
                            v-show="index === hoverIndex"
                            :key="item.id"
                            :src="item.image" 
                            :alt="item.name" 
                            loading="lazy"
                            decoding="async"
                            class="w-full h-auto object-cover transition-opacity duration-300 ease-in-out"
                            :class="index === hoverIndex ? 'relative opacity-100 z-10' : 'absolute inset-0 opacity-0 z-0'"
                        />
                    </div>
                </div>

                <div class="flex-1 grid md:grid-cols-1 xl:grid-cols-2 md:gap-[1.5rem] border-[#26282C]">
                    <div v-for="(item, index) in awards" :key="item.id"
                        @mouseenter="hoverIndex = index"
                        class="year-card group md:h-[15.625rem] border-t border-[#454C5F] px-[1.25rem] py-[1.5rem] flex flex-col justify-between transition-colors duration-300 hover:items-start hover:justify-center hover:bg-[#0043FF] hover:border-[#0043FF]">
                        <div class="flex items-start justify-between group-hover:hidden">
                            <span></span>

                            <span class="md:text-[1rem] leading-none text-[#454C5F] group-hover:text-white/70 transition-colors duration-300">
                                {{ String(index + 1).padStart(2, '0') }}
                            </span>
                        </div>
                       
                        <div class="flex flex-col md:group-hover:gap-[1.25rem] gap-[0.5rem]">
                            <LaurelYear :year="item.year" pc />
                            <p class="md:group-hover:text-[1.5rem] text-[1rem] md:text-[1.25rem] leading-[1.6] text-white/85 group-hover:text-white transition-colors duration-300">
                                {{ item.name }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div 
                v-motion
                :initial="{ opacity: 0, y: 30 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, delay: 150, ease: 'easeOut' } }"
                class="md:hidden"
            >
                <div class="rounded-[0.5rem] overflow-hidden mb-[2rem] bg-[#131416]">
                    <div class="relative w-full">
                        <img 
                            v-for="(item, index) in awards" 
                            v-show="index === activeIndex"
                            :key="item.id"
                            :src="item.image" 
                            :alt="item.name" 
                            loading="lazy"
                            decoding="async"
                            class="w-full h-auto object-cover transition-opacity duration-300 ease-in-out"
                            :class="index === activeIndex ? 'relative opacity-100 z-10' : 'absolute inset-0 opacity-0 z-0'"
                        />
                    </div>
                </div>
                
                <Swiper 
                    :modules="[SwiperPagination, SwiperAutoplay]" 
                    :slides-per-view="1.2" 
                    :space-between="$rs(12)" 
                    :loop="true" 
                    :speed="600"
                    :observer="true"
                    :observe-parents="true"
                    :autoplay="{
                        delay: 5000,
                        disableOnInteraction: false
                    }"
                    :pagination="{ el: '.honors-m-pagination', clickable: true }" 
                    @slide-change="onSlideChange" 
                    class="w-full"
                >
                    <SwiperSlide v-for="(item, index) in awards" :key="item.id">
                        <div class="border-t py-[1.25rem] px-[1rem] h-[12.5rem] flex flex-col gap-[0.625rem] transition-colors duration-300"
                            :class="index === activeIndex ? 'bg-[#0043FF] border-[#0043FF] items-start justify-center' : 'border-[#454C5F] justify-between'">
                            <div :class="index === activeIndex ? 'hidden' : 'flex items-start justify-between'">
                                <span></span>

                                <span class="text-[0.75rem] leading-none text-[#7D86A1]">
                                    {{ String(index + 1).padStart(2, '0') }}
                                </span>
                            </div>
                            <div>
                                <LaurelYear :year="item.year" :active="index === activeIndex" />
                                <p class="text-[1rem] leading-[1.6] mt-[0.5rem]"
                                    :class="index === activeIndex ? 'text-white text-[1.25rem]': 'text-white/85'">
                                    {{ item.name }}
                                </p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>

                <div class="honors-m-pagination flex items-center justify-center gap-[0.5rem] mt-[2rem]"></div>
            </div>
        </template>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from '#imports'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

import LaurelYear from './laurel-year.vue'
import defaultAwardImg from '@/assets/image/award-img.png'

const activeIndex = ref(0)
const hoverIndex = ref(0)
const rawList = ref([])
const isLoading = ref(true)

const { locale } = useI18n()
const { $pb } = useNuxtApp()

function onSlideChange(swiper) {
    activeIndex.value = swiper.realIndex
}

const fetchHonors = async () => {
    isLoading.value = true
    try {
        const records = await $pb.collection('awards_honors').getFullList({
            sort: '+created',
        })
        rawList.value = records || []
    } catch (error) {
        console.error('获取荣誉奖项数据失败:', error)
    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    fetchHonors()
})

const awards = computed(() => {
    const isEn = locale.value === 'en'
    return rawList.value.map(item => {
        const name = isEn ? (item.honors_name_en || item.honors_name) : item.honors_name

        let imageUrl = defaultAwardImg
        if (item.image) {
            const baseUrl = $pb.baseUrl || ''
            imageUrl = `${baseUrl}/api/files/${item.collectionId || 'awards_honors'}/${item.id}/${item.image}`
        }

        return {
            id: item.id,
            year: item.time,
            name: name,
            image: imageUrl
        }
    })
})
</script>

<style scoped>
:deep(.honors-m-pagination .swiper-pagination-bullet) {
    width: 0.375rem;
    height: 0.375rem;
    background-color: #454C5F;
    border-radius: 2px;
    opacity: 1;
    transition: all 0.3s ease;
    cursor: pointer;
    margin: 0 !important;
}

:deep(.honors-m-pagination .swiper-pagination-bullet-active) {
    background-color: #0043FF;
}
</style>