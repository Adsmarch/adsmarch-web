<template>
  <section class="relative w-full bg-black text-white py-[56px] md:pt-[48px] lg:pt-[64px] xl:pt-[80px] 2xl:pt-[96px] 3xl:pt-[120px] overflow-hidden">
    <div v-if="loading" class="flex flex-col md:flex-row md:items-start justify-between gap-8 lg:gap-16 xl:gap-[120px] px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px] animate-pulse max-w-site mx-auto">
      <div class="flex items-start gap-3 xl:gap-6 shrink-0 w-full md:w-[40%]">
        <div class="w-8 h-8 bg-[#2A2F3D] rounded shrink-0 mt-2"></div>
        <div class="w-full h-24 bg-[#2A2F3D] rounded"></div>
      </div>
      <div class="flex flex-col w-full md:w-[50%] lg:w-[43%] space-y-6">
        <div class="hidden md:block w-[160px] h-[160px] bg-[#2A2F3D] rounded"></div>
        <div class="w-3/4 h-10 bg-[#2A2F3D] rounded"></div>
        <div class="w-full h-20 bg-[#2A2F3D] rounded"></div>
      </div>
    </div>

    <div 
      v-else 
      v-motion
      :initial="{ opacity: 0, y: 50 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }"
      class="flex flex-col md:flex-row md:items-start justify-between gap-8 lg:gap-16 xl:gap-[120px] px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px] opacity-0 max-w-site mx-auto"
    >
      <div class="flex items-start gap-3 xl:gap-6 shrink-0">
        <h1 class="text-[40px] md:text-[38.4px] lg:text-[51.2px] xl:text-[64px] 2xl:text-[76.8px] 3xl:text-[96px] font-semibold leading-[1.2] whitespace-nowrap">
          {{ displayTitle }}
        </h1>
      </div>

      <div class="flex flex-col w-full md:w-[50%] lg:w-[43%] md:max-w-[720px] shrink-0 lg:space-y-5 xl:space-y-6 2xl:space-y-7 3xl:space-y-8">
        <div v-if="iconUrl" class="hidden md:block shrink-0 md:w-[80px] md:h-[80px] lg:w-[100px] lg:h-[100px] xl:w-[120px] xl:h-[120px] 2xl:w-[140px] 2xl:h-[140px] 3xl:w-[160px] 3xl:h-[160px]">
          <img :src="iconUrl" alt="Banner Icon" 
            loading="lazy"
            decoding="async"
          class="w-full h-full object-contain block" />
        </div>
        <div class="space-y-3 md:space-y-4 lg:space-y-5 xl:space-y-6">
          <h2 class="text-[24px] md:text-[16px] lg:text-[21.32px] xl:text-[26.67px] 2xl:text-[32px] 3xl:text-[40px] font-semibold leading-[120%]">
            {{ displaySubtitle }}
          </h2>
          <p class="text-[16px] sm:text-[18px] md:text-[9.6px] lg:text-[12.8px] xl:text-[16px] 2xl:text-[19.2px] 3xl:text-[24px] leading-[150%] text-white font-[400]">
            {{ displayDescription }}
          </p>
        </div>
        <div v-if="iconUrl" class="block md:hidden self-end shrink-0 pt-2 w-[72px] h-[72px]">
          <img :src="iconUrl" alt="Banner Icon" 
            loading="lazy"
            decoding="async"
          class="w-full h-full object-contain block" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: { type: Object, default: () => ({}) },
  iconUrl: { type: String, default: '' },
  loading: { type: Boolean, default: false }
})

const { locale } = useI18n()
const isEn = computed(() => locale.value?.startsWith('en'))

const displayTitle = computed(() => isEn.value ? (props.data.title_en || props.data.title) : props.data.title)
const displaySubtitle = computed(() => isEn.value ? (props.data.subtitle_en || props.data.subtitle) : props.data.subtitle)
const displayDescription = computed(() => isEn.value ? (props.data.description_en || props.data.description) : props.data.description)
</script>
<style scoped></style>