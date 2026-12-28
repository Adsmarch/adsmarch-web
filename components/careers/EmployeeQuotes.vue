<template>
    <div class="pt-[3.5rem] md:pt-[0] pb-[0px] text-[#131416]">
        <div v-if="loading" class="pt-[3.5rem] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] pb-8 animate-pulse">
            <div class="flex flex-col items-center justify-center mb-12">
                <div class="h-16 bg-[#D9DDE8] rounded w-1/3"></div>
            </div>
            <div class="hidden md:flex justify-center">
                <div class="w-[48.75rem] xl:w-[71.25rem] h-[22.5rem] bg-[#D9DDE8] rounded-[0.75rem] mx-auto"></div>
            </div>
            <div class="md:hidden w-full px-4">
                <div class="w-full h-[18.75rem] bg-[#D9DDE8] rounded-[0.25rem]"></div>
            </div>
        </div>

        <template v-else>
            <div 
                v-motion
                :initial="{ opacity: 0, y: 30 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
                class="flex flex-col items-center text-center pt-[0] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem]"
            >
                <div class="flex items-start justify-center gap-3 mb-8 md:mb-0">
                    <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
                        {{ $t('careers.employeeQuotes.title') }}
                    </h2>
                </div>
            </div>

            <div 
                v-motion
                :initial="{ opacity: 0, y: 40 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, delay: 200, ease: 'easeOut' } }"
                class="hidden md:block relative pt-[2rem] md:pt-[2.375rem] lg:pt-[2.625rem] xl:pt-[3rem] 2xl:pt-[3.25rem] 3xl:pt-[4rem]"
            >
                <Swiper
                    :modules="[SwiperNavigation, SwiperPagination, SwiperAutoplay]"
                    :slides-per-view="'auto'"
                    :centered-slides="true"
                    :space-between="$rs(32)"
                    :loop="true"
                    :speed="600"
                    :autoplay="{
                        delay: 5000,
                        disableOnInteraction: false
                    }"
                    :observer="true"
                    :observe-parents="true"
                    :watch-slides-progress="true"
                    :pagination="{ clickable: true }"
                    class="quote-swiper w-full !overflow-visible pb-[3rem]"
                >
                    <SwiperSlide v-for="(item, index) in loopQuotes" :key="index" class="!w-[42.5rem] lg:!w-[48.75rem] xl:!w-[71.25rem]">
                        <div class="quote-box-wrap">
                            <div class="quote-content relative bg-white rounded-[0.75rem] p-8 md:p-[3.25rem] lg:p-[4.5rem] flex flex-col justify-between z-10 shadow-sm">
                                <div class="absolute top-[3.25rem] left-[4.5rem] text-[#E5E9F2] select-none pointer-events-none z-10">
                                    <svg width="84" height="56" viewBox="0 0 84 56" fill="currentColor">
                                        <path d="M42.3433 56C43.564 45.3333 46.0055 35.2 49.6676 25.6C53.4823 16 58.2888 7.46667 64.0872 0H84C80.3379 7.31429 77.3624 16.2286 75.0736 26.7429C72.9373 37.1048 71.8692 46.8571 71.8692 56H42.3433ZM0 56C1.22071 45.6381 3.66213 35.6571 7.32425 26.0571C10.9864 16.3048 15.7166 7.61905 21.515 0H41.6567C37.9945 7.16191 35.0191 16 32.7302 26.5143C30.594 37.0286 29.5259 46.8571 29.5259 56H0Z" fill="#D9DDE8"/>
                                    </svg>
                                </div>
                                <p class="relative z-10 text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] xl:text-[2.5rem] 3xl:text-[3rem] font-semibold leading-[1.5] text-[#454C5F] mb-[2rem]">
                                    {{ item.content }}
                                </p>
                                <div class="relative z-10 flex items-center justify-end">
                                    <div class="text-right">
                                        <div class="text-[1.25rem] md:text-[1rem] lg:text-[1.3325rem] xl:text-[1.6669rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-semibold text-[#0043FF]">—— {{ item.name }}</div>
                                        <div class="text-[1rem] md:text-[1.5rem] xl:text-[2rem] text-[#7D86A1] font-semibold">{{ item.role }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>

            <div 
                v-motion
                :initial="{ opacity: 0, y: 30 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, delay: 200, ease: 'easeOut' } }"
                class="md:hidden w-full pb-8 pt-4"
            >
                <Swiper
                    :modules="[SwiperNavigation, SwiperPagination, SwiperAutoplay]"
                    :slides-per-view="1"
                    :space-between="$rs(16)"
                    :loop="true"
                    :speed="600"
                    :autoplay="{
                        delay: 5000,
                        disableOnInteraction: false
                    }"
                    :watch-slides-progress="true"
                    :pagination="{ clickable: true }"
                    class="quote-swiper-mobile w-full !overflow-visible"
                >
                    <SwiperSlide v-for="(item, index) in quotes" :key="index">
                        <div class="quote-box-wrap relative rounded-[0.25rem] bg-white quote-box-wrap-mobile">
                            <div class="quote-content relative bg-white rounded-[0.25rem] p-6 flex flex-col justify-between h-full z-10 quote-content-mobile shadow-sm">
                                <div class="absolute top-[1.5rem] left-[1.5rem] text-[#E5E9F2] select-none pointer-events-none">
                                    <svg width="54" height="54" viewBox="0 0 84 56" fill="currentColor">
                                        <path d="M42.3433 56C43.564 45.3333 46.0055 35.2 49.6676 25.6C53.4823 16 58.2888 7.46667 64.0872 0H84C80.3379 7.31429 77.3624 16.2286 75.0736 26.7429C72.9373 37.1048 71.8692 46.8571 71.8692 56H42.3433ZM0 56C1.22071 45.6381 3.66213 35.6571 7.32425 26.0571C10.9864 16.3048 15.7166 7.61905 21.515 0H41.6567C37.9945 7.16191 35.0191 16 32.7302 26.5143C30.594 37.0286 29.5259 46.8571 29.5259 56H0Z" fill="#D9DDE8"/>
                                    </svg>
                                </div>
                                <p class="relative z-10 text-[1.5rem] font-semibold leading-[1.5] mt-[1.5rem] text-[#454C5F] min-h-[12.5rem]">
                                    {{ item.content }}
                                </p>
                                <div class="relative z-10 flex items-center justify-end">
                                    <div class="text-right">
                                        <div class="text-[1.25rem] font-semibold text-[#0043FF] mb-1">—— {{ item.name }}</div>
                                        <div class="text-[1rem] text-[#7D86A1] font-[400]">{{ item.role }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </template>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const { $pb } = useNuxtApp()
const { t, locale } = useI18n()

const loading = ref(true)
const rawQuotes = ref([])

onMounted(async () => {
    try {
        const records = await $pb.collection('employee_messages').getFullList({
            sort: '-created',
            requestKey: null
        })
        rawQuotes.value = records
    } catch (e) {
        console.error('Failed to fetch employee_messages:', e)
    } finally {
        loading.value = false
    }
})

const quotes = computed(() => {
    const isEn = locale.value?.startsWith('en')
    return rawQuotes.value.map(r => ({
        content: isEn && r.content_en ? r.content_en : r.content,
        name: r.name,
        role: r.department
    }))
})

const loopQuotes = computed(() => quotes.value.length ? [...quotes.value, ...quotes.value] : [])
</script>

<style scoped>
.quote-swiper,
.quote-swiper-mobile {
    overflow: visible;
}

:deep(.quote-swiper .swiper-slide),
:deep(.quote-swiper-mobile .swiper-slide) {
    width: auto;
    height: auto;
    display: flex;
    align-items: center;
}

.quote-box-wrap {
    position: relative;
    width: 100%;
    border-radius: 0.5rem;
    background: #fff;
    overflow: hidden;
    transition: box-shadow 0.3s ease;
    box-shadow: 0px 0.25rem 0.75rem 0px rgba(0, 75, 177, 0.16);
}

.quote-content {
    position: relative;
    margin: 2px;
    border-radius: 0.375rem;
}

:deep(.swiper-slide-active) .quote-box-wrap::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 81.25rem;
    height: 81.25rem;
    transform: translate(-50%, -50%);
    z-index: 1;
    pointer-events: none;
    background-image: conic-gradient(
        from 0deg at 50% 50%,
        transparent 0deg,
        transparent 100deg,
        rgba(0, 67, 255, 1) 280deg,
        rgba(0, 67, 255, 1) 330deg,
        rgba(0, 67, 255, 1) 360deg
    );
    animation: borderRotate 3s linear infinite;
}

@keyframes borderRotate {
    0% {
        transform: translate(-50%, -50%) rotate(0deg);
    }
    100% {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}

:deep(.swiper-pagination) {
    bottom: -4rem !important;
    display: flex;
    justify-content: center;
    gap: 0.75rem;
}

:deep(.swiper-pagination-bullet) {
    width: 0.75rem;
    height: 0.75rem;
    background: #D9DDE8;
    opacity: 1;
    border-radius: 2px;
    transition: all 0.3s ease;
}

:deep(.swiper-pagination-bullet-active) {
    background: #0043FF;
}
@media screen and (max-width: 768px) {
    :deep(.swiper-pagination) {
        bottom: -2rem !important;
        gap: 0.5rem;
    }
    :deep(.swiper-pagination-bullet) {
        width: 0.375rem;
        height: 0.375rem;
    }
}
</style>
```[cite: 14]