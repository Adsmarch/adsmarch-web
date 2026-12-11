<template>
  <section class="relative w-full bg-black text-white px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px] pb-[56px] md:pb-[48px] lg:pb-[64px] xl:pb-[80px] 2xl:pb-[96px] 3xl:pb-[120px] overflow-hidden select-none max-w-site mx-auto">
    <div class="flex flex-col md:flex-row items-stretch justify-between gap-10 md:gap-12 lg:gap-20">
      
      <div class="w-full md:w-auto md:order-2 flex row-reverse md:flex-col justify-between items-end shrink-0 xl:gap-16">
        <div class="w-full flex items-center justify-between md:justify-start gap-6">
          
          <div v-if="loading" class="w-[280px] md:w-[450px] h-[80px] md:h-[160px] bg-[#2A2F3D] rounded animate-pulse"></div>

          <div v-else
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }"
          class="relative pt-2 opacity-0">
            <h2 class="text-[40px] md:text-[38.4px] lg:text-[51.2px] xl:text-[64px] 2xl:text-[76.8px] 3xl:text-[96px] font-semibold leading-[1.2] whitespace-pre-line tracking-tight md:mr-[32px]">
              {{ $t('partner.title') }}
            </h2>
          </div>
        </div>
      </div>

      <div v-if="loading" class="w-full md:w-[62%] md:order-1 animate-pulse">
        <div class="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 py-8 border-y border-[#454C5F]">
          <div v-for="i in 10" :key="i" class="h-20 bg-[#131416] rounded"></div>
        </div>
      </div>

      <div 
        v-else 
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 600, ease: 'easeOut' } }"
        class="w-full md:w-[62%] md:order-1"
      >
        <div class="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-1 md:gap-y-4 gap-x-1 md:gap-x-4 items-center justify-items-center py-4 md:py-0">
          <div 
            v-for="(logoUrl, index) in logos" 
            :key="index"
            class="w-[112px] h-[64px] md:w-[120px] md:h-[60px] lg:w-[200px] lg:h-[100px] xl:w-[160px] xl:h-[80px] 2xl:w-[200px] 2xl:h-[100px] relative overflow-hidden flex items-center justify-center group"
          >
            <img 
              :src="logoUrl" 
              :alt="`Partner ${index + 1}`" 
              class="w-full h-full object-contain object-center transition-transform duration-500 ease-in-out group-hover:scale-125"
              loading="lazy"
              decoding="async"
              :class="{ 'scale-125': activeIndex === index }"
            />
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onUnmounted, watch } from 'vue'

const props = defineProps({
  logos: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  sectionTitle: { type: String, default: '' }
})

const activeIndex = ref(0)
let timer = null

const startWave = () => {
  if (timer) clearInterval(timer)
  if (!props.logos.length) return

  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % props.logos.length
  }, 400) 
}

watch(() => props.logos, (newVal) => {
  if (newVal && newVal.length > 0) {
    startWave()
  }
}, { immediate: true })

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.circular-text {
    transform-origin: center;
    animation: circular-spin 12s linear infinite;
}

@keyframes circular-spin {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}
</style>