<template>
  <section 
    class="relative w-full bg-black text-white px-[0.9375rem] md:pl-[2.5rem] xl:pl-[7.5rem] overflow-hidden select-none"
  >
    <div
    v-motion
    :initial="{ opacity: 0, y: 50 }"
    :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, ease: 'easeOut' } }" 
    class="flex items-start justify-end gap-6 my-8 md:my-[3rem] lg:my-[4rem] xl:my-[5rem] 2xl:my-[6rem] 3xl:my-[7.5rem] max-w-site mx-auto">
      <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2] tracking-tight text-left w-[15rem] sm:w-[30rem] md:w-[42.5rem] xl:w-[66.5rem]">
        {{ $t('homeValue.title') }}
      </h2>
    </div>
    
    <div class="max-w-site mx-auto overflow-hidden">
      <Swiper
        :modules="[SwiperNavigation, SwiperAutoplay]"
        :slides-per-view="1.2"
        :space-between="$rs(16)"
        :autoplay="{
          delay: 5000,
          disableOnInteraction: false
        }"
        :loop="true"
        :breakpoints="{
          '769': { slidesPerView: 3, spaceBetween: $rs(20) },
          '960': { slidesPerView: 3.5, spaceBetween: $rs(24) },
          '1152': { slidesPerView: 4, spaceBetween: $rs(24) },
          '1440': { slidesPerView: 4, spaceBetween: $rs(24) },
        }"
        @swiper="onSwiper"
        class="w-full !overflow-visible max-w-site mx-auto"
      >

        <template v-if="isLoading">
          <SwiperSlide 
            v-for="n in 4" 
            :key="`skeleton-${n}`"
            class="h-auto"
          >
            <div :class="['transition-all duration-300', n % 2 === 0 ? 'md:mt-[5rem]' : 'mt-0']">
              <div class="h-[24.75rem] xl:h-[32.5rem] rounded-md bg-[#101216] border border-[#232730] p-6 flex flex-col justify-end animate-pulse">
                <div class="w-10 h-10 bg-white/10 rounded mb-6"></div>
                <div class="w-3/4 h-8 bg-white/10 rounded mb-3"></div>
                <div class="w-1/2 h-6 bg-white/10 rounded mb-4"></div>
                <div class="w-full h-12 bg-white/5 rounded"></div>
              </div>
            </div>
          </SwiperSlide>
        </template>

        <template v-else>
          <SwiperSlide 
            v-for="(item, index) in cardConfigs" 
            :key="item.id" 
            v-slot="{ isActive }"
            class="h-auto"
          >
            <div 
              v-motion
              :initial="{ opacity: 0, y: 40 }"
              :visible-once="{ 
                opacity: 1, 
                y: 0, 
                transition: { 
                  duration: 600, 
                  delay: index * 120, 
                  ease: 'easeOut' 
                } 
              }"
              :class="['transition-all duration-300', index % 2 === 1 ? 'md:mt-[5rem]' : 'mt-0']"
            >
              <NuxtLinkLocale
                :to="`/services/${item.url}`"
                :class="[
                  'group gradient-card relative block h-[24.75rem] xl:h-[32.5rem] rounded-md overflow-hidden transition-all duration-500 border border-[#232730]',
                  isActive ? 'active-gradient-card md:!bg-[#101216] md:hover:active-gradient-card' : 'bg-[#101216] hover:active-gradient-card'
                ]"
              >
                <div 
                  class="absolute inset-0 z-0 transition-opacity duration-500"
                  :class="[
                    isActive 
                      ? 'opacity-0 md:opacity-100 md:group-hover:opacity-0' 
                      : 'opacity-100 group-hover:opacity-0'
                  ]"
                >
                  <img 
                    v-if="item.cover_image"
                    :src="`https://admins.adsmarch.cn/api/files/services/${item.id}/${item.cover_image}`" 
                    :alt="item.title" 
                    loading="lazy"
                    decoding="async"
                    class="w-full h-full object-cover" 
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                </div>

                <div class="relative z-10 h-full px-4 py-5 xl:px-6 xl:py-8 flex flex-col justify-end">                 
                  <div class="relative flex flex-col justify-end">
                    <h3 class="text-[1.75rem] md:text-[1rem] lg:text-[1.3325rem] xl:text-[1.6669rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-semibold text-white mb-2 leading-[1.2]">
                      {{ item.title }}
                    </h3>

                    <p class="text-[1.125rem] md:text-[0.6rem] lg:text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.5rem] text-white font-semibold leading-[1.2] mb-4">
                      {{ item.subtitle }}
                    </p>

                    <div 
                      :class="[
                        'grid transition-all duration-500 ease-in-out',
                        isActive 
                          ? 'grid-rows-[1fr] opacity-100 mb-8 md:grid-rows-[0fr] md:opacity-0 md:mb-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-hover:mb-8' 
                          : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mb-8'
                      ]"
                    >
                      <div class="overflow-hidden">
                        <div 
                          class="text-[1rem] md:text-[0.5rem] lg:text-[0.6669rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] text-[#7D86A1] leading-[1.5] rich-text-desc"
                          v-html="item.shortdesc"
                        ></div>
                      </div>
                    </div>

                    <div 
                      :class="[
                        'grid transition-all duration-500 ease-in-out',
                        isActive 
                          ? 'grid-rows-[1fr] opacity-100 md:grid-rows-[0fr] md:opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100' 
                          : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100'
                      ]"
                    >
                      <div class="overflow-hidden">
                        <div class="text-[#0043FF] transition-transform duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1">
                          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M29 28.3812H27.2496V5.98803L4.23761 29L3 27.7624L26.012 4.75043H3.6188V3H28.1248L29 3.87521V28.3812Z" fill="#0043FF"/>
                          </svg>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>
              </NuxtLinkLocale>
            </div>
          </SwiperSlide>
        </template>
      </Swiper>

      <div class="flex justify-center items-center space-x-4 mt-12 md:mt-16 relative z-20">
        <button 
          @click="slidePrev" 
          class="group w-10 h-10 xl:w-16 xl:h-16 flex items-center justify-center transition cursor-pointer focus:outline-none"
          aria-label="Previous Slide"
        >
          <svg class="w-full h-full" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" rx="4" fill="#131416" class="transition-colors duration-200 group-hover:fill-[#103C93]"/>
            <path d="M20.2679 30.7622H48L47.9646 33.2021H20.2351L27.0324 40H23.9912L16 32.0174L24.0265 24H26.997L20.2679 30.7622Z" fill="#7D86A1" class="transition-colors duration-200 group-hover:fill-white"/>
          </svg>
        </button>
        
        <button 
          @click="slideNext" 
          class="group w-10 h-10 xl:w-16 xl:h-16 flex items-center justify-center transition active:scale-95 cursor-pointer focus:outline-none"
          aria-label="Next Slide"
        >
          <svg class="w-full h-full" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" rx="4" fill="#0043FF" class="transition-colors duration-200 group-hover:fill-[#103C93]"/>
            <path d="M44.7321 30.7622H17L17.0354 33.2021H44.7649L37.9676 40H41.0088L49 32.0174L40.9735 24H38.003L44.7321 30.7622Z" fill="white"/>
          </svg>
        </button>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Autoplay as SwiperAutoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'

const swiperRef = ref(null)
const rawList = ref([]) 
const isLoading = ref(true)
const { locale } = useI18n() 

const { $pb } = useNuxtApp()

const onSwiper = (swiper) => {
  swiperRef.value = swiper
}

const slidePrev = () => {
  swiperRef.value?.slidePrev()
}

const slideNext = () => {
  swiperRef.value?.slideNext()
}

const fetchServices = async () => {
  isLoading.value = true
  try {
    const records = await $pb.collection('services').getFullList({
      sort: '+sort,+created',
    })
    rawList.value = records || []
  } catch (error) {
    console.error('获取服务数据失败:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchServices()
})

const cardConfigs = computed(() => {
  const isEn = locale.value === 'en'
  return rawList.value.map(item => ({
    id: item.id,
    url: item.url,
    cover_image: item.cover_image,
    title: isEn ? (item.title_en || item.title) : item.title,
    subtitle: isEn ? (item.subtitle_en || item.subtitle) : item.subtitle,
    shortdesc: isEn ? (item.shortdesc_en || item.shortdesc) : item.shortdesc,
  }))
})
</script>

<style scoped>
.active-gradient-card,
.gradient-card:hover {
  background: 
    linear-gradient(180deg, #131416 0%, #000000 100%) padding-box,
    linear-gradient(180deg, #0043FF 0%, #131416 100%) border-box !important;
  border: 1px solid transparent !important;
}

:deep(.rich-text-desc a) {
  color: #0043FF;
  text-decoration: underline;
}
:deep(.rich-text-desc p) {
  margin: 0;
}
</style>
