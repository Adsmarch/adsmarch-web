<template>
    <div ref="sectionRef" class="pb-[28px] md:pb-[48px] lg:pb-[64px] xl:pb-[80px] 2xl:pb-[96px] 3xl:pb-[120px] px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px] m-auto">
        <div v-if="loading" class="grid xl:grid-cols-4 md:grid-cols-3 gap-[24px] animate-pulse">
            <div class="col-span-2 md:col-span-1 xl:col-span-2 pr-10 md:pr-4 h-[300px] bg-[#131416] rounded"></div>
            <div v-for="i in 3" :key="i" class="h-[400px] bg-[#131416] rounded"></div>
        </div>
        <template v-else>
            <div class="hidden md:block w-full">
                <div class="grid xl:grid-cols-4 md:grid-cols-3 gap-[24px] mb-[32px] md:mb-[38px] lg:mb-[42px] xl:mb-[48px] 2xl:mb-[52px] 3xl:mb-[64px]">
                    <div 
                        v-motion
                        :initial="{ opacity: 0, y: 30 }"
                        :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
                        class="col-span-2 md:col-span-1 xl:col-span-2 pr-10 md:pr-4 flex flex-col justify-center"
                    >
                        <div class="flex items-start gap-3 mb-[20px] md:mb-[24px]">
                            <h2 class="text-[40px] md:text-[38.4px] lg:text-[51.2px] xl:text-[64px] 2xl:text-[76.8px] 3xl:text-[96px] font-semibold leading-[1.2]">
                                {{ $t('about.leaderTeam.title') }}
                            </h2>
                        </div>
                        <p class="text-[16px] md:text-[20px] lg:text-[24px] leading-[1.5] text-[#fff]">
                            {{ $t('about.leaderTeam.desc') }}
                        </p>
                    </div>                   
                </div>

                <div v-if="members.length > 0" 
                    v-motion
                    :initial="{ opacity: 0, y: 40 }"
                    :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
                    class="relative w-full mt-[24px] overflow-hidden"
                >
                    <Swiper
                        :modules="[SwiperNavigation, SwiperPagination, SwiperAutoplay]"
                        :slides-per-view="4"
                        :space-between="24"
                        :loop="true"
                        :speed="600"
                        :autoplay="{ delay: 5000, disableOnInteraction: false }"
                        :pagination="{ el: '.team-pagination-pc', clickable: true }"
                        :navigation="{
                            prevEl: '.team-prev-pc',
                            nextEl: '.team-next-pc'
                        }"
                        :breakpoints="{
                            '768': { slidesPerView: 3, spaceBetween: 20 },
                            '1024': { slidesPerView: 3, spaceBetween: 24 },
                            '1280': { slidesPerView: 4, spaceBetween: 24 }
                        }"
                        class="w-full !overflow-visible"
                        @swiper="onPcSwiper"
                    >
                        <SwiperSlide v-for="(member, index) in members" :key="index" class="h-auto box-border shrink-0">
                            <div class="team-card bg-[#131416] border border-transparent transition-colors duration-300 h-full flex flex-col justify-between rounded-[4px] md:rounded-[8px] overflow-hidden">
                                <div class="aspect-[1/1] overflow-hidden">
                                    <img
                                        :src="member.photo.large"
                                        :srcset="`${member.photo.small} 400w, ${member.photo.large} 800w`"
                                        sizes="(min-width: 1280px) 24vw, 32vw"
                                        :alt="member.name"
                                        class="w-full h-full object-cover"
                                        loading="lazy"
                                        decoding="async" />
                                </div>
                                <div class="px-[16px] py-[24px] md:py-[32px] flex-1 flex flex-col justify-start md:min-h-[280px] lg:min-h-[320px] xl:min-h-[350px] 2xl:min-h-[300px]">
                                    <div>
                                        <div class="member-name text-[28px] md:text-[34px] lg:text-[40px] leading-[1.2] font-[600] text-white mb-[4px] md:mb-[8px] transition-colors duration-300">
                                            {{ member.name }}
                                        </div>
                                        <div class="md:text-[20px] text-[16px] leading-[1.2] font-[600] text-[#0043FF] mb-[16px] md:mb-[24px]">
                                            {{ member.role }}
                                        </div>
                                    </div>
                                    <p class="md:text-[20px] text-[16px] leading-[1.5] text-[#FFFFFF]">
                                        {{ member.desc }}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>

                    <div class="flex items-end justify-between mt-[40px]">
                        <div class="team-pagination-pc flex items-center gap-[12px]"></div>
                        <div class="flex items-center space-x-3">
                            <button class="team-prev-pc w-16 h-16 flex items-center justify-center rounded-xs group transition cursor-pointer" aria-label="Previous Slide">
                                <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="4" class="fill-[#131416] group-hover:fill-[#103C93]" /><path d="M20.2679 30.7622H48L47.9646 33.2021H20.2351L27.0324 40H23.9912L16 32.0174L24.0265 24H26.997L20.2679 30.7622Z" fill="#7D86A1"/></svg>
                            </button>
                            <button class="team-next-pc w-16 h-16 flex items-center justify-center rounded-xs group transition cursor-pointer" aria-label="Next Slide">
                                <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="4" class="fill-[#0043FF] group-hover:fill-[#103C93]" /><path d="M44.7321 30.7622H17L17.0354 33.2021H44.7649L37.9676 40H41.0088L49 32.0174L40.9735 24H38.003L44.7321 30.7622Z" fill="white"/></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div 
                v-motion
                :initial="{ opacity: 0, y: 30 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
                class="md:hidden py-[28px]"
            >
                <div class="flex items-start gap-3 mb-[20px]">
                    <h2 class="text-[40px] font-[600] leading-none">
                        {{ $t('about.leaderTeam.title') }}
                    </h2>
                </div>
                <p class="text-[16px] leading-[1.6] text-[#7D86A1] mb-[32px]">
                    {{ $t('about.leaderTeam.desc') }}
                </p>

                <div class="flex items-center justify-end gap-[20px] mb-[32px]">
                    <button id="team-swiper-prev"
                        class="w-[40px] h-[40px] rounded bg-[#131416] flex items-center justify-center transition hover:bg-[#103C93] group"
                        :aria-label="$t('about.leaderTeam.prev')">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-[40px] h-[40px]" viewBox="0 0 40 40" fill="none">
                            <path d="M12.6675 19.2264H30L29.9779 20.7513H12.647L16.8952 25H14.9945L10 20.0109L15.0166 15H16.8731L12.6675 19.2264Z" fill="#7D86A1" class="group-hover:fill-white" />
                        </svg>
                    </button>
                    <button id="team-swiper-next"
                        class="w-[40px] h-[40px] rounded bg-[#0043FF] flex items-center justify-center transition hover:bg-[#103C93]"
                        :aria-label="$t('about.leaderTeam.next')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 64 64" fill="none">
                            <path d="M44.7321 30.7622H17L17.0354 33.2021H44.7649L37.9676 40H41.0088L49 32.0174L40.9735 24H38.003L44.7321 30.7622Z" fill="white" />
                        </svg>
                    </button>
                </div>

                <Swiper :modules="[SwiperNavigation, SwiperAutoplay]" :slides-per-view="1.1" :space-between="12" :loop="true" :speed="600"
                    :autoplay="{ delay: 5000, disableOnInteraction: false }"
                    :watch-slides-progress="true" :navigation="{
                        prevEl: '#team-swiper-prev',
                        nextEl: '#team-swiper-next'
                    }" class="w-full" @swiper="onSwiper" @slide-change="onSlideChange">

                    <SwiperSlide v-for="(member, index) in members" :key="index">
                        <div class="team-card bg-[#131416] rounded-[4px] md:rounded-[8px] overflow-hidden">
                            <div class="aspect-[1/1] overflow-hidden">
                                <img
                                    :src="member.photo.large"
                                    :srcset="`${member.photo.small} 400w, ${member.photo.large} 800w`"
                                    sizes="88vw"
                                    :alt="member.name"
                                    class="w-full h-full object-cover"
                                    loading="lazy"
                                    decoding="async" />
                            </div>
                            <div class="p-4">
                                <div class="member-name text-[28px] font-[600] text-white mb-1">
                                    {{ member.name }}
                                </div>
                                <div class="text-[16px] font-[500] text-[#0043FF] mb-2">
                                    {{ member.role }}
                                </div>
                                <p class="text-[16px] leading-[1.6] text-[#7D86A1] min-h-[105px]">
                                    {{ member.desc }}
                                </p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>

                <div class="mt-[32px] h-[4px] bg-gray-800 rounded-full overflow-hidden">
                    <div class="h-full bg-blue-600 rounded-full" :style="{
                        width: `${swiperProgress}%`,
                        transition: 'width 0.6s ease'
                    }"></div>
                </div>
            </div>
        </template>
    </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const { $pb } = useNuxtApp()
const { locale } = useI18n()

const loading = ref(true)
const rawMembers = ref([])
const sectionRef = ref(null)

onMounted(async () => {
    try {
        const records = await $pb.collection('leaders').getFullList({
            sort: 'sort_order',
            filter: 'is_active = true',
            requestKey: null 
        })
        rawMembers.value = records
    } catch (e) {
        console.error('Failed to fetch leaders:', e)
    } finally {
        loading.value = false
    }

    initObserver()
})

const members = computed(() => {
    const isEn = locale.value?.startsWith('en')
    return rawMembers.value.map(r => ({
        name: isEn && r.name_en ? r.name_en : r.name,
        role: isEn && r.position_en ? r.position_en : r.position,
        desc: isEn && (r.desc_en || r.short_desc_en) ? (r.desc_en || r.short_desc_en) : (r.desc || r.short_desc),
        photo: r.avatar ? {
            small: $pb.files.getURL(r, r.avatar, { thumb: '400x0' }),
            large: $pb.files.getURL(r, r.avatar, { thumb: '800x0' })
        } : { small: '', large: '' }
    }))
})

const swiperProgress = ref(0)
const pcSwiper = ref(null)
const mobileSwiper = ref(null)
const isInCenter = ref(false)
let observer = null

const initObserver = () => {
    if (!import.meta.client || !sectionRef.value) return

    observer = new IntersectionObserver((entries) => {
        const entry = entries[0]
        if (!entry) return
        isInCenter.value = entry.isIntersecting
        syncAutoplay()
    }, {
        threshold: 0,
        rootMargin: '-40% 0px -40% 0px'
    })

    observer.observe(sectionRef.value)
}

const syncAutoplay = () => {
    [pcSwiper.value, mobileSwiper.value].forEach((swiper) => {
        if (!swiper?.autoplay) return
        if (isInCenter.value) {
            swiper.autoplay.start()
        } else {
            swiper.autoplay.stop()
        }
    })
}

function onPcSwiper(swiper) {
    pcSwiper.value = swiper
    swiper.autoplay.stop()
    syncAutoplay()
}

function onSwiper(swiper) {
    mobileSwiper.value = swiper
    swiper.autoplay.stop()
    syncAutoplay()
    updateProgress(swiper)
    nextTick(() => { updateProgress(swiper) })
}

onUnmounted(() => {
    observer?.disconnect()
    observer = null
})
function onSlideChange(swiper) {
    updateProgress(swiper)
}
function updateProgress(swiper) {
    const total = members.value.length
    if (!total) { swiperProgress.value = 0; return }
    const slidesPerView = Number(swiper.params.slidesPerView) || 1
    const realIndex = typeof swiper.realIndex === 'number' ? swiper.realIndex : swiper.activeIndex
    const progress = (realIndex + slidesPerView) / total
    swiperProgress.value = Math.min(100, Math.max(0, progress * 100))
}
</script>

<style scoped>
:deep(.team-pagination-pc .swiper-pagination-bullet) {
    width: 12px;
    height: 12px;
    background-color: #454C5F;
    border-radius: 2px;
    opacity: 1;
    transition: all 0.3s ease;
    cursor: pointer;
    margin: 0 !important;
}
:deep(.team-pagination-pc .swiper-pagination-bullet-active) {
    background-color: #0043FF;
}
</style>