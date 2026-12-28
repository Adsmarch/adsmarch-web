<template>
  <div class="px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] pb-[4rem] md:pb-[3rem] lg:pb-[4rem] xl:pb-[5rem] 2xl:pb-[6rem] 3xl:pb-[7.5rem] m-auto">
    <div v-if="loading" class="pt-[3.5rem] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] animate-pulse space-y-6">
      <div class="h-16 md:h-24 bg-[#2A2F3D] rounded w-3/4"></div>
      <div class="h-32 bg-[#131416] rounded w-full"></div>
      <div class="w-full aspect-[16/9] md:aspect-[21/9] bg-[#131416] rounded-[0.25rem] md:rounded-xl mt-8"></div>
    </div>

    <template v-else>
      <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-[2rem] md:mb-[4rem] pt-[3.5rem] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem]">
        <div
        v-motion
        :initial="{ opacity: 0, y: 50 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 200, ease: 'easeOut' } }" 
         class="flex flex-col opacity-0">
          <h1 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2] whitespace-pre-line" v-html="displayTitle">
          </h1>
        </div>
      </div>
      <div class="flex items-end md:justify-between md:gap-8 gap-[0.625rem]">
        <span></span>
        <div
        v-motion
        :initial="{ opacity: 0, y: 50 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 200, ease: 'easeOut' } }" 
         class="md:order-2 order-1 text-sm md:text-base flex flex-col gap-[0.75rem] md:gap-[0.875rem] xl:gap-[1.5rem] opacity-0">
          <div class="text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] xl:text-[1.5rem] 2xl:text-[1.75rem] 3xl:text-[2rem] font-[400] leading-[150%] text-white" v-html="displayDescription"></div>
        </div>
      </div>
    </template>
  </div>

  <div class="w-full full-bleed">
    <div class="relative" v-if="!loading && images.length > 0">
      <Swiper
        :modules="[SwiperNavigation, SwiperPagination, SwiperAutoplay]"
        :slides-per-view="1.4"
        :centered-slides="true"
        :space-between="$rs(16)"
        :loop="true"
        :speed="600"
        :autoplay="{ delay: 5000, disableOnInteraction: false }"
        :pagination="{ el: '#about-swiper-pagination', clickable: true, type: 'custom', renderCustom: renderPagination }"
        :navigation="{ prevEl: '#about-swiper-prev', nextEl: '#about-swiper-next' }"
        :breakpoints="{ 768: { slidesPerView: 2, spaceBetween: $rs(24) } }"
        class="about-swiper w-full"
      >
        <SwiperSlide v-for="(img, index) in loopImages" :key="index">
          <div class="overflow-hidden rounded-[0.25rem] md:rounded-[0.5rem]  aspect-[12/7.5] bg-[#131416]">
            <img
              :src="img.large"
              :srcset="`${img.small} 400w, ${img.large} 1200w`"
              sizes="(min-width: 768px) 48vw, 72vw"
              class="w-full md:h-auto object-cover select-none"
              alt=""
              loading="lazy"
              decoding="async" />
          </div>
        </SwiperSlide>
      </Swiper>
      <button id="about-swiper-next" class="hidden md:flex px-[0.625rem] py-[0.625rem] absolute right-[7.5%] top-1/2 -translate-y-1/2 z-10 lg:w-[4rem] lg:h-[4rem] md:w-[3rem] md:h-[3rem] rounded-[0.25rem] bg-[#0043FF] text-white items-center justify-center hover:bg-[#103C93] transition">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="16" viewBox="0 0 32 16" fill="none"><path d="M27.7321 6.76219H0L0.0353947 9.20206H27.7649L20.9676 16H24.0088L32 8.01745L23.9735 0H21.003L27.7321 6.76219Z" fill="white" /></svg>
      </button>
    </div>
    <div id="about-swiper-pagination" class="!relative flex justify-center gap-2 lg:mt-[4rem] md:mt-[3rem] mt-[2rem]"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const props = defineProps({
  data: { type: Object, default: () => ({}) },
  loading: { type: Boolean, default: false }
})

const { $pb } = useNuxtApp()
const { locale } = useI18n()
const isEn = computed(() => locale.value?.startsWith('en'))

const displayTitle = computed(() => isEn.value ? (props.data.title_en || props.data.title) : props.data.title)
const displayDescription = computed(() => isEn.value ? (props.data.description_en || props.data.description) : props.data.description)

const images = computed(() => {
  if (!props.data?.file_url) return []
  const fileUrls = Array.isArray(props.data.file_url) ? props.data.file_url : [props.data.file_url]
  return fileUrls.map(f => ({
    small: $pb.files.getURL(props.data, f, { thumb: '400x0' }),
    large: $pb.files.getURL(props.data, f, { thumb: '1200x0' })
  }))
})

const loopImages = computed(() => images.value.length ? [...images.value, ...images.value] : [])

function renderPagination(swiper) {
  const real = images.value.length || 1
  const active = swiper.realIndex % real
  let html = ''
  for (let i = 0; i < real; i++) {
    html += `<span class="swiper-pagination-bullet${i === active ? ' swiper-pagination-bullet-active' : ''}"></span>`
  }
  return html
}
</script>
<style scoped>
.about-swiper { overflow: hidden; }
:deep(.about-swiper .swiper-wrapper) { align-items: stretch; }
:deep(.about-swiper .swiper-slide) { height: auto; }
:deep(.swiper-pagination-bullet) { width: 0.75rem; height: 0.75rem; background: #454C5F; opacity: 1; border-radius: 2px; transition: all 0.3s; }
:deep(.swiper-pagination-bullet-active) { background: #0043FF; }
:deep(strong) {
  font-weight: 600;
  color: #fff;
}
:deep(p) {
  margin-bottom: 0.5rem;
}
@media screen and (max-width: 768px) {
  :deep(strong) {
    font-size: 1.25rem;
    display: block;
    margin-bottom: 0.25rem;
  }
  :deep(p) {
    font-size: 1rem;
    margin-bottom: 0.75rem;
  }
  :deep(p):last-child{
    margin-bottom: 0;
  }
  :deep(.swiper-pagination-bullet) { width: 0.375rem; height: 0.375rem; background: #454C5F; opacity: 1; border-radius: 1px; transition: all 0.3s; }
}
</style>