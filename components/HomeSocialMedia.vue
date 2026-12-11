<template>
  <section class="relative w-full bg-black text-white py-[56px] md:pt-[48px] lg:pt-[64px] xl:pt-[80px] 2xl:pt-[96px] 3xl:pt-[120px] overflow-hidden">
    <div
    v-motion
    :initial="{ opacity: 0, y: 50 }"
    :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, ease: 'easeOut' } }" 
    class="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-12 md:mb-[120px] px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px] max-w-site mx-auto">
      
      <h2 class="text-[40px] md:text-[38.4px] lg:text-[51.2px] xl:text-[64px] 2xl:text-[76.8px] 3xl:text-[96px] font-semibold leading-[1.2]">
        {{ $t('homeSocialMedia.title') }}
      </h2>

      <div class="flex items-start gap-3 xl:gap-6 justify-end">
        <div class="w-[70%] xl:w-[auto]">
          <i18n-t 
            keypath="homeSocialMedia.subtitle" 
            tag="div" 
            class="text-[28px] md:text-[25.6px] lg:text-[34.13px] xl:text-[42.67px] 2xl:text-[51.2px] 3xl:text-[64px] font-semibold leading-[1.2] mb-3"
          >
            <template #count>
              <span class="text-[#0043FF] font-semibold">200+</span>
            </template>
          </i18n-t>

          <p class="text-[#0043FF] text-[18px] md:text-[16px] lg:text-[21.32px] xl:text-[26.67px] 2xl:text-[32px] 3xl:text-[40px] font-semibold">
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
                class="w-[200px] h-[80px] md:w-[128px] md:h-[64px] lg:w-[170.67px] lg:h-[85.33px] xl:w-[213.33px] xl:h-[106.67px] 2xl:w-[256px] 2xl:h-[128px] 3xl:w-auto 3xl:h-auto object-contain transition-all duration-300"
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
                class="w-[200px] h-[80px] md:w-[128px] md:h-[64px] lg:w-[170.67px] lg:h-[85.33px] xl:w-[213.33px] xl:h-[106.67px] 2xl:w-[256px] 2xl:h-[128px] 3xl:w-auto 3xl:h-auto object-contain transition-all duration-300"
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