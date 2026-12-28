<template>
  <section class="relative w-full bg-black text-white px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] overflow-hidden max-w-site mx-auto">
    
    <div v-if="loading" class="w-[18.75rem] md:w-[28.125rem] h-[3rem] md:h-[5rem] bg-[#2A2F3D] rounded animate-pulse mb-8 md:mb-[4rem]"></div>
    <div v-else 
    v-motion
    :initial="{ opacity: 0, y: 50 }"
    :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }"
    class="flex items-start gap-3 xl:gap-6 shrink-0 mb-8 md:mb-[4rem] opacity-0">
      <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2] whitespace-nowrap">
        {{ $t('appService.title', '我们的服务') }}
      </h2>
    </div>

    <div v-if="loading" class="w-full animate-pulse">
      <div class="h-[26.25rem] bg-[#131416]/50 p-6"></div>
    </div>

    <div 
      v-else 
      v-motion
      :initial="{ opacity: 0, y: 40 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
      class="relative w-full"
    >
      <div v-if="items.length === 1" class="w-full">
        <div class="block md:hidden w-full">
          <div 
            v-for="(item, index) in items" 
            :key="item.id" 
            class="service-card single-card-m group relative flex flex-col justify-between h-[30rem] p-6 overflow-hidden w-full transition-all duration-300"
          >
            <div class="card-bg-wrap absolute inset-0 z-0">
              <img :src="item.image" :alt="displayItemTitle(item)"
                loading="lazy"
                decoding="async"
              class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80"></div>
            </div>

            <div class="card-icon relative z-10 flex items-center justify-between">
              <span></span>
              <span class="card-index text-[0.875rem] text-[#7D86A1] font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
            </div>

            <div class="relative z-10 mt-auto">
              <h3 class="card-title text-[1.5rem] sm:text-[1.75rem] font-bold mb-3 leading-tight transition-colors duration-300 text-white">
                {{ displayItemTitle(item) }}
              </h3>
              <div class="grid grid-rows-[1fr] opacity-100 mb-2">
                <div class="overflow-hidden">
                  <ul class="card-points space-y-2 text-[1rem] text-[#7D86A1] group-hover:text-white transition-colors duration-300">
                    <li v-if="getPoint(item, 1)">{{ getPoint(item, 1) }}</li>
                    <li v-if="getPoint(item, 2)">{{ getPoint(item, 2) }}</li>
                    <li v-if="getPoint(item, 3)">{{ getPoint(item, 3) }}</li>
                    <li v-if="getPoint(item, 4)">{{ getPoint(item, 4) }}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="single-card-pc hidden md:flex w-full bg-transparent overflow-hidden min-h-[31.25rem] lg:min-h-[36.25rem] group transition-all duration-300">
          <div class="w-1/2 relative overflow-hidden group/img">
            <img :src="items[0].image" :alt="displayItemTitle(items[0])"
              loading="lazy"
              decoding="async"
            class="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
          </div>

          <div class="w-1/2 p-10 lg:p-16 xl:p-20 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span></span>
              <span class="text-[1.25rem] text-[#7D86A1] group-hover:text-white transition-colors duration-300 font-semibold tracking-wider">01</span>
            </div>

            <div class="my-auto py-8">
              <h3 class="text-[2rem] lg:text-[2.5rem] xl:text-[3rem] font-bold mb-6 leading-tight text-white group-hover:text-[#0043FF] transition-colors duration-300">
                {{ displayItemTitle(items[0]) }}
              </h3>
              <ul class="space-y-3 text-[1.125rem] md:text-[0.6rem] lg:text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.5rem] text-[#7D86A1] group-hover:text-white transition-colors duration-300 leading-relaxed">
                <li v-if="getPoint(items[0], 1)">{{ getPoint(items[0], 1) }}</li>
                <li v-if="getPoint(items[0], 2)">{{ getPoint(items[0], 2) }}</li>
                <li v-if="getPoint(items[0], 3)">{{ getPoint(items[0], 3) }}</li>
                <li v-if="getPoint(items[0], 4)">{{ getPoint(items[0], 4) }}</li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      <div v-else>
        <div class="block md:hidden w-full">
          <Swiper
            :modules="[SwiperNavigation, SwiperPagination, SwiperAutoplay]"
            :slides-per-view="1.2"
            :space-between="$rs(16)"
            :loop="true"
            :speed="600"
            :autoplay="{ delay: 5000, disableOnInteraction: false }"
            :pagination="{ el: '.service-pagination-m', clickable: true }"
            class="w-full !overflow-visible md:pl-[2.5rem] xl:pl-[7.5rem]"
          >
            <SwiperSlide v-for="(item, index) in items" :key="item.id" v-slot="{ isActive }" class="h-auto box-border shrink-0">
              <div class="service-card group relative flex flex-col justify-between h-[26.25rem] p-6 overflow-hidden transition-all duration-300 w-full">
                <div class="card-bg-wrap absolute inset-0 z-0">
                  <img :src="item.image" :alt="displayItemTitle(item)"
                    loading="lazy"
                    decoding="async"
                  class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80"></div>
                </div>

                <div class="card-icon relative z-10 flex items-center justify-between">
                  <span></span>
                  <span class="card-index text-[0.875rem] text-[#7D86A1] font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                </div>

                <div class="relative z-10 mt-auto">
                  <h3 class="card-title text-[1.25rem] sm:text-[1.5rem] font-bold mb-2 leading-tight transition-colors duration-300 text-white">
                    {{ displayItemTitle(item) }}
                  </h3>
                  <div 
                    :class="[
                      'grid transition-all duration-500 ease-in-out',
                      isActive 
                        ? 'grid-rows-[1fr] opacity-100 mb-2 md:grid-rows-[0fr] md:opacity-0 md:mb-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-hover:mb-2' 
                        : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mb-2'
                    ]"
                  >
                    <div class="overflow-hidden">
                      <ul class="card-points space-y-2 text-[1rem] text-[#7D86A1] group-hover:text-white transition-colors duration-300">
                        <li v-if="getPoint(item, 1)">{{ getPoint(item, 1) }}</li>
                        <li v-if="getPoint(item, 2)">{{ getPoint(item, 2) }}</li>
                        <li v-if="getPoint(item, 3)">{{ getPoint(item, 3) }}</li>
                        <li v-if="getPoint(item, 4)">{{ getPoint(item, 4) }}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>

          <div class="flex items-center justify-between mt-8">
            <div class="service-pagination-m flex items-center gap-[0.5rem]"></div>
          </div>
        </div>

        <div class="hidden md:block w-full">
          <div v-if="items.length < 3" class="grid grid-cols-2 gap-[1.5rem]">
            <div v-for="(item, index) in items" :key="item.id" class="h-auto box-border shrink-0 w-full">
              <div class="service-card group relative flex flex-col justify-between p-6 h-[32.5rem] overflow-hidden transition-all duration-300 w-full">
                <div class="card-bg-wrap absolute inset-0 z-0">
                  <img :src="item.image" :alt="displayItemTitle(item)"
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80"></div>
                </div>

                <div class="card-icon relative z-10 flex items-center justify-between">
                 <span></span>
                  <span class="card-index md:text-[1.25rem] text-[#7D86A1] font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                </div>

                <div class="relative z-10 mt-auto">
                  <h3 class="card-title text-[1.75rem] md:text-[1rem] lg:text-[1.3325rem] xl:text-[1.6669rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-bold mb-4 leading-tight transition-colors duration-300 text-white">
                    {{ displayItemTitle(item) }}
                  </h3>
                  <div class="grid transition-all duration-500 ease-in-out grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mb-4">
                    <div class="overflow-hidden">
                      <ul class="card-points space-y-2 text-[1rem] md:text-[0.6rem] lg:text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.5rem] text-[#7D86A1] group-hover:text-white transition-colors duration-300">
                        <li v-if="getPoint(item, 1)">{{ getPoint(item, 1) }}</li>
                        <li v-if="getPoint(item, 2)">{{ getPoint(item, 2) }}</li>
                        <li v-if="getPoint(item, 3)">{{ getPoint(item, 3) }}</li>
                        <li v-if="getPoint(item, 4)">{{ getPoint(item, 4) }}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <template v-else>
            <Swiper
              :modules="[SwiperNavigation, SwiperPagination, SwiperAutoplay]"
              :slides-per-view="2.8"
              :space-between="$rs(24)"
              :loop="true"
              :speed="600"
              :autoplay="{ delay: 5000, disableOnInteraction: false }"
              :pagination="{ el: '.service-pagination-pc', clickable: true }"
              :breakpoints="{
                '900': { slidesPerView: 2.8, spaceBetween: $rs(24) },
                '960': { slidesPerView: 3, spaceBetween: $rs(24) },
                '1200': { slidesPerView: 3.8, spaceBetween: $rs(24) },
              }"
              @swiper="onSwiper"
              class="w-full !overflow-visible"
            >
              <SwiperSlide v-for="(item, index) in items" :key="item.id" v-slot="{ isActive }" class="h-auto box-border shrink-0">
                <div class="service-card group relative flex flex-col justify-between aspect-[4.4/5.6] p-6 overflow-hidden  w-full">
                  <div class="card-bg-wrap absolute inset-0 z-0">
                    <img :src="item.image" :alt="displayItemTitle(item)" 
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-cover" />
                    <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80"></div>
                  </div>

                  <div class="card-icon relative z-10 flex items-center justify-between">
                    <span></span>
                    <span class="card-index md:text-[1.25rem] text-[#7D86A1] font-semibold tracking-wider group-hover:text-white transition-colors duration-300">
                      {{ String(index + 1).padStart(2, '0') }}
                    </span>
                  </div>

                  <div class="relative z-10 mt-auto">
                    <h3 class="card-title text-[1.75rem] md:text-[1rem] lg:text-[1.3325rem] xl:text-[1.6669rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-bold mb-4 leading-tight transition-colors duration-300 text-white">
                      {{ displayItemTitle(item) }}
                    </h3>
                    <div 
                      :class="[
                        'grid transition-all duration-500 ease-in-out',
                        isActive 
                          ? 'grid-rows-[1fr] opacity-100 mb-4 md:grid-rows-[0fr] md:opacity-0 md:mb-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-hover:mb-4' 
                          : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mb-4'
                      ]"
                    >
                      <div class="overflow-hidden">
                        <ul class="card-points space-y-2 text-[1rem] md:text-[0.6rem] lg:text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.5rem] text-[#7D86A1] group-hover:text-white transition-colors duration-300">
                          <li v-if="getPoint(item, 1)">{{ getPoint(item, 1) }}</li>
                          <li v-if="getPoint(item, 2)">{{ getPoint(item, 2) }}</li>
                          <li v-if="getPoint(item, 3)">{{ getPoint(item, 3) }}</li>
                          <li v-if="getPoint(item, 4)">{{ getPoint(item, 4) }}</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

            <div class="flex items-end justify-between mt-[4rem]">
              <div class="service-pagination-pc flex items-center gap-[0.75rem]"></div>
              <div class="flex items-center space-x-3">
                <button @click="slidePrev" class="w-16 h-16 flex items-center justify-center rounded-xs group transition cursor-pointer">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="4" class="fill-[#131416] group-hover:fill-[#103C93]" /><path d="M20.2679 30.7622H48L47.9646 33.2021H20.2351L27.0324 40H23.9912L16 32.0174L24.0265 24H26.997L20.2679 30.7622Z" fill="#7D86A1"/></svg>
                </button>
                <button @click="slideNext" class="w-16 h-16 flex items-center justify-center rounded-xs group transition cursor-pointer">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="4" class="fill-[#0043FF] group-hover:fill-[#103C93]" /><path d="M44.7321 30.7622H17L17.0354 33.2021H44.7649L37.9676 40H41.0088L49 32.0174L40.9735 24H38.003L44.7321 30.7622Z" fill="white"/></svg>
                </button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Pagination as SwiperPagination, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const props = defineProps({
  items: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false }
})

const { locale } = useI18n()
const isEn = computed(() => locale.value?.startsWith('en'))

const displayItemTitle = (item) => isEn.value ? (item.title_en || item.title) : item.title

const getPoint = (item, index) => {
  const field = isEn.value ? `point${index}_en` : `point${index}`
  return item[field] || item[`point${index}`] || ''
}

const swiperRef = ref(null)
const onSwiper = (swiper) => { swiperRef.value = swiper }
const slidePrev = () => { swiperRef.value?.slidePrev() }
const slideNext = () => { swiperRef.value?.slideNext() }
</script>

<style scoped>
:deep(.swiper-slide) { flex-shrink: 0; box-sizing: border-box; width: 27.5rem; }
.service-card { background-color: transparent !important; 
  /* border-left: 1px solid #454C5F; */
 }
.service-card .card-bg-wrap { opacity: 1 !important; }

.single-card-m {
  background-color: transparent !important;
  /* border-left: 1px solid #454C5F !important; */
}
.single-card-m:hover,
.single-card-m:active {
  background-color: #131416 !important;
  /* border-left: 1px solid #0043FF !important; */
}
.single-card-m:hover .card-bg-wrap,
.single-card-m:active .card-bg-wrap {
  opacity: 0 !important;
}
.single-card-m:hover .card-title,
.single-card-m:active .card-title {
  color: #0043FF !important;
}
.single-card-m:hover .card-index,
.single-card-m:hover .card-icon svg,
.single-card-m:active .card-index,
.single-card-m:active .card-icon svg {
  color: #ffffff !important;
}

.single-card-pc:hover {
  background-color: #131416 !important;
  /* border-left: 1px solid #0043FF !important; */
}

@media (max-width: 1023px) {
  :deep(.swiper-slide-active) .service-card { background-color: #131416 !important; border-image-source: linear-gradient(180deg, #0043FF 0%, #131416 100%) !important; border-image-slice: 1 !important; }
  :deep(.swiper-slide-active) .service-card .card-bg-wrap { opacity: 0 !important; }
  :deep(.swiper-slide-active) .service-card .card-title { color: #0043FF !important; }
  :deep(.swiper-slide-active) .service-card .card-index,:deep(.swiper-slide-active) .service-card .card-icon svg { color: #ffffff !important; }
}
@media (min-width: 1024px) {
  .service-card:hover { background-color: #131416 !important; border-image-source: linear-gradient(180deg, #0043FF 0%, #131416 100%) !important; border-image-slice: 1 !important; }
  .service-card:hover .card-bg-wrap { opacity: 0 !important; }
  .service-card:hover .card-title { color: #0043FF !important; }
}
:deep(.service-pagination-pc .swiper-pagination-bullet),
:deep(.service-pagination-m .swiper-pagination-bullet) { width: 0.75rem; height: 0.75rem; background-color: #454C5F; border-radius: 2px; opacity: 1; transition: all 0.3s ease; cursor: pointer; margin: 0 !important; }
:deep(.service-pagination-pc .swiper-pagination-bullet-active),
:deep(.service-pagination-m .swiper-pagination-bullet-active) { background-color: #0043FF; }
@media (max-width: 768px) { :deep(.service-pagination-m .swiper-pagination-bullet) { width: 6px; height: 6px; border-radius: 1px; } }
</style>