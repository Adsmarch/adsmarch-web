<template>
    <div ref="sectionRef" class="pb-[1.75rem] md:pb-[3rem] lg:pb-[4rem] xl:pb-[5rem] 2xl:pb-[6rem] 3xl:pb-[7.5rem] px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] m-auto">
        <div v-if="loading" class="grid xl:grid-cols-4 md:grid-cols-3 gap-[1.5rem] animate-pulse">
            <div class="col-span-2 md:col-span-1 xl:col-span-2 pr-10 md:pr-4 h-[18.75rem] bg-[#131416] rounded"></div>
            <div v-for="i in 3" :key="i" class="h-[25rem] bg-[#131416] rounded"></div>
        </div>
        <template v-else>
            <div class="hidden md:block w-full">
                <div class="grid xl:grid-cols-4 md:grid-cols-3 gap-[1.5rem] mb-[2rem] md:mb-[2.375rem] lg:mb-[2.625rem] xl:mb-[3rem] 2xl:mb-[3.25rem] 3xl:mb-[4rem]">
                    <div 
                        v-motion
                        :initial="{ opacity: 0, y: 30 }"
                        :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
                        class="col-span-2 md:col-span-1 xl:col-span-2 pr-10 md:pr-4 flex flex-col justify-center"
                    >
                        <div class="flex items-start gap-3 mb-[1.25rem] md:mb-[1.5rem]">
                            <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
                                {{ $t('about.leaderTeam.title') }}
                            </h2>
                        </div>
                        <p class="text-[1rem] md:text-[1.25rem] lg:text-[1.5rem] leading-[1.5] text-[#fff]">
                            {{ $t('about.leaderTeam.desc') }}
                        </p>
                    </div>                   
                </div>

                <div v-if="members.length > 0" 
                    v-motion
                    :initial="{ opacity: 0, y: 40 }"
                    :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
                    class="relative w-full mt-[1.5rem] overflow-hidden"
                >
                    <Swiper
                        :modules="[SwiperNavigation, SwiperPagination, SwiperAutoplay]"
                        :slides-per-view="4"
                        :space-between="$rs(24)"
                        :loop="true"
                        :speed="600"
                        :autoplay="{ delay: 5000, disableOnInteraction: false }"
                        :pagination="{ el: '.team-pagination-pc', clickable: true }"
                        :navigation="{
                            prevEl: '.team-prev-pc',
                            nextEl: '.team-next-pc'
                        }"
                        :breakpoints="{
                            '768': { slidesPerView: 3, spaceBetween: $rs(20) },
                            '900': { slidesPerView: 3, spaceBetween: $rs(24) },
                            '960': { slidesPerView: 4, spaceBetween: $rs(24) }
                        }"
                        class="w-full !overflow-visible"
                        @swiper="onPcSwiper"
                    >
                        <SwiperSlide v-for="(member, index) in members" :key="index" class="h-auto box-border shrink-0">
                            <div class="team-card bg-[#131416] border border-transparent transition-colors duration-300 h-full flex flex-col justify-between rounded-[0.25rem] md:rounded-[0.5rem] overflow-hidden">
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
                                <div class="px-[1rem] py-[1.5rem] md:py-[2rem] flex-1 flex flex-col justify-start md:min-h-[17.5rem] lg:min-h-[20rem] xl:min-h-[21.875rem] 2xl:min-h-[18.75rem]">
                                    <div>
                                        <div class="member-name text-[1.75rem] md:text-[2.125rem] lg:text-[2.5rem] leading-[1.2] font-[600] text-white mb-[0.25rem] md:mb-[0.5rem] transition-colors duration-300">
                                            {{ member.name }}
                                        </div>
                                        <div class="md:text-[1.25rem] text-[1rem] leading-[1.2] font-[600] text-[#0043FF] mb-[1rem] md:mb-[1.5rem]">
                                            {{ member.role }}
                                        </div>
                                    </div>
                                    <p class="md:text-[1.25rem] text-[1rem] leading-[1.5] text-[#FFFFFF]">
                                        {{ member.desc }}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>

                    <div class="flex items-end justify-between mt-[2.5rem]">
                        <div class="team-pagination-pc flex items-center gap-[0.75rem]"></div>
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
                class="md:hidden py-[1.75rem]"
            >
                <div class="flex items-start gap-3 mb-[1.25rem]">
                    <h2 class="text-[2.5rem] font-[600] leading-none">
                        {{ $t('about.leaderTeam.title') }}
                    </h2>
                </div>
                <p class="text-[1rem] leading-[1.6] text-[#7D86A1] mb-[2rem]">
                    {{ $t('about.leaderTeam.desc') }}
                </p>

                <div class="flex items-center justify-end gap-[1.25rem] mb-[2rem]">
                    <button id="team-swiper-prev"
                        class="w-[2.5rem] h-[2.5rem] rounded bg-[#131416] flex items-center justify-center transition hover:bg-[#103C93] group"
                        :aria-label="$t('about.leaderTeam.prev')">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-[2.5rem] h-[2.5rem]" viewBox="0 0 40 40" fill="none">
                            <path d="M12.6675 19.2264H30L29.9779 20.7513H12.647L16.8952 25H14.9945L10 20.0109L15.0166 15H16.8731L12.6675 19.2264Z" fill="#7D86A1" class="group-hover:fill-white" />
                        </svg>
                    </button>
                    <button id="team-swiper-next"
                        class="w-[2.5rem] h-[2.5rem] rounded bg-[#0043FF] flex items-center justify-center transition hover:bg-[#103C93]"
                        :aria-label="$t('about.leaderTeam.next')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 64 64" fill="none">
                            <path d="M44.7321 30.7622H17L17.0354 33.2021H44.7649L37.9676 40H41.0088L49 32.0174L40.9735 24H38.003L44.7321 30.7622Z" fill="white" />
                        </svg>
                    </button>
                </div>

                <Swiper :modules="[SwiperNavigation, SwiperAutoplay]" :slides-per-view="1.1" :space-between="$rs(12)" :loop="true" :speed="600"
                    :autoplay="{ delay: 5000, disableOnInteraction: false }"
                    :watch-slides-progress="true" :navigation="{
                        prevEl: '#team-swiper-prev',
                        nextEl: '#team-swiper-next'
                    }" class="w-full" @swiper="onSwiper" @slide-change="onSlideChange">

                    <SwiperSlide v-for="(member, index) in members" :key="index">
                        <div class="team-card bg-[#131416] rounded-[0.25rem] md:rounded-[0.5rem] overflow-hidden">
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
                                <div class="member-name text-[1.75rem] font-[600] text-white mb-1">
                                    {{ member.name }}
                                </div>
                                <div class="text-[1rem] font-[500] text-[#0043FF] mb-2">
                                    {{ member.role }}
                                </div>
                                <p class="text-[1rem] leading-[1.6] text-[#7D86A1] min-h-[6.5625rem]">
                                    {{ member.desc }}
                                </p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>

                <div class="mt-[2rem] h-[0.25rem] bg-gray-800 rounded-full overflow-hidden">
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
    width: 0.75rem;
    height: 0.75rem;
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