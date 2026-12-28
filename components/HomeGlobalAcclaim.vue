<template>
  <section ref="sectionRef" class="relative w-full bg-black text-white min-h-[100vh]">
    <div class="sticky top-0 min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] pt-[1.75rem] pb-[3.5rem] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] md:pb-[3rem] lg:pb-[4rem] xl:pb-[5rem] 2xl:pb-[6rem] 3xl:pb-[7.5rem] max-w-site mx-auto">
      <div 
        class="flex flex-col items-center transition-transform duration-700 ease-out z-20 gap-3 xl:gap-6"
        :class="[
          isScrolled 
            ? '-translate-y-4 md:-translate-y-8' 
            : 'translate-y-[7.5rem] md:translate-y-[11.25rem]'
        ]"
      >
        <svg class="w-[1.5625rem] h-[1.25rem] xl:w-[3.0625rem] xl:h-[2.5rem]" width="49" height="40" viewBox="0 0 49 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M35.3466 15.7127L49 5.97319V35.6087L42.884 40L42.8811 39.9963L42.8762 40L42.876 39.9902L32.4039 26.9848L24.5869 34.5114L16.7175 26.9861L6.17228 39.9842V40L6.16414 39.9941L6.15957 40L0 35.6087L0.00762511 35.5976V5.97319L13.7342 15.6989L24.5639 0L35.3466 15.7127ZM38.8335 20.794L42.8391 26.6309L42.8123 16.9632L38.8335 20.794ZM6.20938 26.6071L10.2285 20.7809L6.23616 16.9632L6.20938 26.6071ZM21.4433 21.1609L24.5869 23.3883L27.7124 21.1586L24.5907 17.2818L21.4433 21.1609Z" fill="#0043FF"/>
        </svg>

        <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold text-center leading-[1.2]">
          {{ $t('homeGlobalAcclaim.title') }}
        </h2>
      </div>

      <div class="w-full max-w-site mx-auto mt-6 md:mt-[1.5rem] z-10">      
        <div v-if="loading" class="w-full">
          <div class="hidden md:grid grid-cols-3 gap-6">
            <div v-for="i in 3" :key="i" class="p-8 flex flex-col justify-between h-[28.75rem] xl:h-[33.75rem] bg-[#131416]/40 animate-pulse">
              <div class="flex justify-between items-center">
                <div class="w-5 h-5 bg-[#2A2F3D] rounded"></div>
                <div class="w-8 h-4 bg-[#2A2F3D] rounded"></div>
              </div>

              <div class="w-full h-[10rem] xl:h-[12.5rem] bg-[#2A2F3D]/60 rounded my-4"></div>

              <div class="flex flex-col items-start gap-4 xl:gap-6">
                <div class="w-32 h-10 bg-[#2A2F3D] rounded"></div>
                <div class="w-full h-14 bg-[#2A2F3D] rounded"></div>
              </div>
            </div>
          </div>

          <div class="block md:hidden">
            <div class="p-6  flex flex-col justify-between h-[27.5rem] bg-[#131416]/40 animate-pulse">
              <div class="flex justify-between items-center">
                <div class="w-4 h-4 bg-[#2A2F3D] rounded"></div>
                <div class="w-6 h-4 bg-[#2A2F3D] rounded"></div>
              </div>

              <div class="w-full h-[9.375rem] bg-[#2A2F3D]/60 rounded my-3"></div>

              <div class="flex flex-col items-start gap-3">
                <div class="w-24 h-8 bg-[#2A2F3D] rounded"></div>
                <div class="w-full h-14 bg-[#2A2F3D] rounded"></div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="w-full">
          <div class="hidden md:grid grid-cols-3 gap-6 md:gap-2 xl:gap-0">
            <div 
              v-for="(item, index) in listData" 
              :key="index"
              class="group p-8 md:p-4 xl:p-6 2xl:p-8 flex flex-col justify-between transition-all duration-700 ease-out hover:bg-[#131416]"
              :class="[
                isScrolled 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-20 pointer-events-none'
              ]"
              :style="{ transitionDelay: isScrolled ? `${index * 150 + 200}ms` : '0ms' }"
            >
              <div class="flex justify-between items-center text-[1.25rem] font-semibold text-[#454C5F]">
                <span></span>
                <span>0{{ index + 1 }}</span>
              </div>

              <div v-if="item.imageUrl" class="w-full aspect-[16/9] my-8 overflow-hidden bg-[#0D0E10] flex items-center justify-center rounded-[1.25rem]">
                <img 
                  :src="item.imageUrl" 
                  :alt="item.title" 
                  loading="lazy"
                  class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div class="flex flex-col items-start gap-4 xl:gap-5">
                <div class="flex items-center gap-2">
                  <img src="../assets/image/title-icon.svg" alt="Title Logo" class="h-10 xl:h-14 w-auto" />
                  <span class="text-[2.25rem] xl:text-[3.25rem] font-bold tracking-tight text-white leading-none">
                    {{ item.year }}
                  </span>
                  <img src="../assets/image/title-icon.svg" alt="Title Logo" class="h-10 xl:h-14 w-auto scale-x-[-1]" />
                </div>
                <p 
                  :class="[
                    'font-semibold text-[#0043FF] leading-[1.3] text-left line-clamp-2 xl:min-h-[4rem]',
                    isEn ? 'text-[0.875rem] xl:text-[1.125rem]' : 'text-[1.125rem] md:text-[0.6rem] lg:text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.5rem]'
                  ]"
                >
                  {{ item.title }}
                </p>
              </div>
            </div>
          </div>

          <div 
            class="block md:hidden transition-all duration-1000 ease-out"
            :class="[
              isScrolled 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-16 pointer-events-none'
            ]"
          >
            <Swiper
              :modules="[SwiperPagination]"
              :slides-per-view="1.1"
              :space-between="$rs(16)"
              :pagination="{ clickable: true, el: '.custom-swiper-pagination' }"
              class="w-full !overflow-visible"
            >
              <SwiperSlide v-for="(item, index) in listData" :key="index">
                <div class="flex flex-col justify-between h-[27.5rem] px-[1.25rem] py-[1.5rem] bg-[#131416]/30">
                  <div class="flex justify-between items-center text-base font-semibold text-[#454C5F]">
                    <span></span>
                    <span>0{{ index + 1 }}</span>
                  </div>

                  <div v-if="item.imageUrl" class="w-full aspect-[16/9] my-3 overflow-hidden bg-[#0D0E10] flex items-center justify-center">
                    <img 
                      :src="item.imageUrl" 
                      :alt="item.title" 
                      loading="lazy"
                      class="w-full h-full object-cover"
                    />
                  </div>

                  <div class="flex flex-col items-start gap-3">
                    <div class="flex items-center gap-1.5">
                      <img src="../assets/image/title-icon.svg" alt="Title Logo" class="h-9 w-auto" />
                      <span class="text-[1.875rem] font-semibold text-white leading-[1.2]">
                        {{ item.year }}
                      </span>
                      <img src="../assets/image/title-icon.svg" alt="Title Logo" class="h-9 w-auto scale-x-[-1]" />
                    </div>

                    <p 
                      :class="[
                        'font-semibold text-[#0043FF] leading-[1.25] text-left line-clamp-3 min-h-[5rem]',
                        isEn ? 'text-[0.8125rem]' : 'text-[1.25rem]'
                      ]"
                    >
                      {{ item.title }}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

            <div class="custom-swiper-pagination flex justify-center gap-2 mt-6"></div>
          </div>
        </div>
      </div>
      <nuxtLink
          to="/awards"
          class="inline-flex items-center justify-center gap-2 md:gap-1 xl:gap-2 px-4 py-2.5 3xl:px-8 3xl:py-4 bg-[#0043FF] text-white text-[0.875rem] md:text-[0.5rem] lg:text-[0.6625rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] font-semibold rounded hover:bg-[#103C93] transition-all duration-700 ease-out w-[9rem] md:w-[6rem] lg:w-[8rem] xl:w-[10rem] 2xl:w-[12rem] 3xl:w-[15rem] h-[2.5rem] md:h-[1.6rem] lg:h-[2.1331rem] xl:h-[2.6669rem] 2xl:h-[3.2rem] 3xl:h-[4rem]md:mt-16 mt-12"
          :class="isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none'"
        >
        {{ $t('homeGlobalAcclaim.viewMore') }}
        <svg width="6" height="12" viewBox="0 0 6 12" fill="none" class="w-1.5 h-2.5 md:w-1 md:h-1.5 xl:w-[0.3rem] xl:h-[0.6rem] 2xl:w-[0.375rem] 2xl:h-[0.75rem] ml-1"><path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"></path></svg>
      </nuxtLink>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination as SwiperPagination } from 'swiper/modules'
import PocketBase from 'pocketbase'

import 'swiper/css'
import 'swiper/css/pagination'

const { locale } = useI18n()
const isEn = computed(() => locale.value?.startsWith('en'))

const pb = new PocketBase('https://admins.adsmarch.cn')

const rawAcclaimList = ref([])
const loading = ref(true)

const fetchAcclaimData = async () => {
  try {
    loading.value = true
    const records = await pb.collection('index_acclaim').getFullList({
      sort: 'created',
    })
    rawAcclaimList.value = records || []
  } catch (err) {
    console.error('获取荣誉成就数据失败:', err)
  } finally {
    loading.value = false
  }
}

const listData = computed(() => {
  return rawAcclaimList.value.map(item => ({
    year: item.time || '',
    title: isEn.value ? (item.text_en || item.text) : (item.text || ''),
    imageUrl: item.image ? pb.files.getURL(item, item.image) : ''
  }))
})

const sectionRef = ref(null)
const isScrolled = ref(false)

const handleScroll = () => {
  if (!sectionRef.value) return
  const rect = sectionRef.value.getBoundingClientRect()

  if (rect.top <= window.innerHeight * 0.1) {
    isScrolled.value = true
  } else {
    isScrolled.value = false
  }
}

onMounted(() => {
  fetchAcclaimData()
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
:deep(.custom-swiper-pagination .swiper-pagination-bullet) {
  width: 0.5rem;
  height: 0.5rem;
  background-color: #454C5F;
  opacity: 1;
  transition: all 0.3s ease;
  margin: 0 0.25rem;
  border-radius: 0;
}

:deep(.custom-swiper-pagination .swiper-pagination-bullet-active) {
  background-color: #0043FF;
}
</style>
