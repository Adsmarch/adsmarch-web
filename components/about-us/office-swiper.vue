<template>
  <div v-if="loopImages.length" class="w-full full-bleed">
    <div class="relative">
      <Swiper
        :modules="[SwiperAutoplay]"
        :slides-per-view="1.4"
        :centered-slides="true"
        :space-between="$rs(16)"
        :loop="true"
        :speed="600"
        :autoplay="{ delay: 5000, disableOnInteraction: false }"
        :breakpoints="{ 768: { slidesPerView: 2, spaceBetween: $rs(24) } }"
        class="office-swiper w-full"
      >
        <SwiperSlide v-for="(img, index) in loopImages" :key="index">
          <div class="overflow-hidden rounded-[0.25rem] md:rounded-[0.5rem] aspect-[3/2] bg-[#131416]">
            <img
              :src="img.large"
              :srcset="`${img.small} 400w, ${img.large} 1200w`"
              sizes="(min-width: 1440px) 900px, 72vw"
              class="w-full h-full object-cover select-none"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'

const props = defineProps({
  images: { type: Array, default: () => [] }
})

const normalized = computed(() =>
  props.images
    .map(img => (typeof img === 'string' ? { small: img, large: img } : img))
    .filter(img => img?.large)
)

const loopImages = computed(() => {
  const imgs = normalized.value
  if (!imgs.length) return []
  const repeat = Math.max(2, Math.ceil(6 / imgs.length))
  return Array.from({ length: repeat }, () => imgs).flat()
})
</script>

<style scoped>
.office-swiper {
  overflow: hidden;
}

:deep(.office-swiper .swiper-slide) {
  height: auto;
}
</style>
