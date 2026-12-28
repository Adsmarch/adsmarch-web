<template>
  <section class="relative w-full bg-black text-white py-[3.5rem] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] overflow-hidden">
    <div
    v-motion
    :initial="{ opacity: 0, y: 50 }"
    :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, ease: 'easeOut' } }" 
    class="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-12 md:mb-[7.5rem] px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] max-w-site mx-auto">
      
      <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
        {{ $t('homeSocialMedia.title') }}
      </h2>

      <div class="flex items-start gap-3 xl:gap-6 justify-end">
        <div class="w-[70%] xl:w-[auto]">
          <i18n-t 
            keypath="homeSocialMedia.subtitle" 
            tag="div" 
            class="text-[1.75rem] md:text-[1.6rem] lg:text-[2.1331rem] xl:text-[2.6669rem] 2xl:text-[3.2rem] 3xl:text-[4rem] font-semibold leading-[1.2] mb-3"
          >
            <template #count>
              <span class="text-[#0043FF] font-semibold">200+</span>
            </template>
          </i18n-t>

          <p class="text-[#0043FF] text-[1.125rem] md:text-[1rem] lg:text-[1.3325rem] xl:text-[1.6669rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-semibold">
            {{ $t('homeSocialMedia.tag') }}
          </p>
        </div>
      </div>

    </div>

    <div class="relative w-full overflow-hidden mask-gradient max-w-site mx-auto">
      <div class="marquee-container">
        <div class="marquee-content animate-marquee-left">
          <template v-for="n in 2" :key="`row1-${n}`">
            <div 
              v-for="(imgSrc, index) in row1Images" 
              :key="`r1-${n}-${index}`" 
              class="marquee-item"
            >
              <img 
                :src="imgSrc" 
                :alt="`media-icon-${index + 1}`" 
                loading="lazy"
                decoding="async"
                class="w-[12.5rem] h-[5rem] md:w-[8rem] md:h-[4rem] lg:w-[10.6669rem] lg:h-[5.3331rem] xl:w-[13.3331rem] xl:h-[6.6669rem] 2xl:w-[16rem] 2xl:h-[8rem] 3xl:w-auto 3xl:h-auto object-contain transition-all duration-300"
              />
            </div>
          </template>
        </div>
      </div>

      <div class="marquee-container">
        <div class="marquee-content animate-marquee-right">
          <template v-for="n in 2" :key="`row2-${n}`">
            <div 
              v-for="(imgSrc, index) in row2Images" 
              :key="`r2-${n}-${index}`" 
              class="marquee-item"
            >
              <img 
                :src="imgSrc" 
                :alt="`media-icon-${index + 7}`" 
                loading="lazy"
                decoding="async"
                class="w-[12.5rem] h-[5rem] md:w-[8rem] md:h-[4rem] lg:w-[10.6669rem] lg:h-[5.3331rem] xl:w-[13.3331rem] xl:h-[6.6669rem] 2xl:w-[16rem] 2xl:h-[8rem] 3xl:w-auto 3xl:h-auto object-contain transition-all duration-300"
              />
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const allImagesMap = import.meta.glob('@/assets/image/social-media-icon-*.{png,jpg,svg,webp}', {
  eager: true,
  import: 'default'
})

const sortedImages = computed(() => {
  return Object.keys(allImagesMap)
    .sort((a, b) => {
      const numA = parseInt(a.match(/social-media-icon-(\d+)/)?.[1] || '0', 10)
      const numB = parseInt(b.match(/social-media-icon-(\d+)/)?.[1] || '0', 10)
      return numA - numB
    })
    .map(key => allImagesMap[key])
})

const row1Images = computed(() => sortedImages.value.slice(0, 8))
const row2Images = computed(() => sortedImages.value.slice(8, 16))
</script>

<style scoped>
.marquee-container {
  display: flex;
  overflow: hidden;
  user-select: none;
  width: 100%;
}

.marquee-content {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-around;
  min-width: 100%;
}
.marquee-item {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.animate-marquee-left {
  animation: marquee-left 25s linear infinite;
}

.animate-marquee-right {
  animation: marquee-right 25s linear infinite;
}

.marquee-container:hover .marquee-content {
  animation-play-state: paused;
}

@keyframes marquee-left {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}

@keyframes marquee-right {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0%); }
}

.mask-gradient {
  mask-image: linear-gradient(
    to right,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 1) 12%,
    rgba(0, 0, 0, 1) 88%,
    rgba(0, 0, 0, 0) 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 1) 12%,
    rgba(0, 0, 0, 1) 88%,
    rgba(0, 0, 0, 0) 100%
  );
}
</style>