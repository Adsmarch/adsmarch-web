<template>
  <section class="relative w-full bg-black text-white py-[3.5rem] md:pt-[3rem] lg:pt-[4rem] xl:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] overflow-hidden">
    <div v-if="loading" class="flex flex-col md:flex-row md:items-start justify-between gap-8 lg:gap-16 xl:gap-[7.5rem] px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] animate-pulse max-w-site mx-auto">
      <div class="flex items-start gap-3 xl:gap-6 shrink-0 w-full md:w-[40%]">
        <div class="w-8 h-8 bg-[#2A2F3D] rounded shrink-0 mt-2"></div>
        <div class="w-full h-24 bg-[#2A2F3D] rounded"></div>
      </div>
      <div class="flex flex-col w-full md:w-[50%] lg:w-[43%] space-y-6">
        <div class="hidden md:block w-[10rem] h-[10rem] bg-[#2A2F3D] rounded"></div>
        <div class="w-3/4 h-10 bg-[#2A2F3D] rounded"></div>
        <div class="w-full h-20 bg-[#2A2F3D] rounded"></div>
      </div>
    </div>

    <div 
      v-else 
      v-motion
      :initial="{ opacity: 0, y: 50 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }"
      class="flex flex-col md:flex-row md:items-start justify-between gap-8 lg:gap-16 xl:gap-[7.5rem] px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] opacity-0 max-w-site mx-auto"
    >
      <div class="flex items-start gap-3 xl:gap-6 shrink-0">
        <h1 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2] whitespace-nowrap">
          {{ displayTitle }}
        </h1>
      </div>

      <div class="flex flex-col w-full md:w-[50%] lg:w-[43%] md:max-w-[45rem] shrink-0 lg:space-y-5 xl:space-y-6 2xl:space-y-7 3xl:space-y-8">
        <div v-if="iconUrl" class="hidden md:block shrink-0 md:w-[5rem] md:h-[5rem] lg:w-[6.25rem] lg:h-[6.25rem] xl:w-[7.5rem] xl:h-[7.5rem] 2xl:w-[8.75rem] 2xl:h-[8.75rem] 3xl:w-[10rem] 3xl:h-[10rem]">
          <img :src="iconUrl" alt="Banner Icon" 
            loading="lazy"
            decoding="async"
          class="w-full h-full object-contain block" />
        </div>
        <div class="space-y-3 md:space-y-4 lg:space-y-5 xl:space-y-6">
          <h2 class="text-[1.5rem] md:text-[1rem] lg:text-[1.3325rem] xl:text-[1.6669rem] 2xl:text-[2rem] 3xl:text-[2.5rem] font-semibold leading-[120%]">
            {{ displaySubtitle }}
          </h2>
          <p class="text-[1rem] sm:text-[1.125rem] md:text-[0.6rem] lg:text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2rem] 3xl:text-[1.5rem] leading-[150%] text-white font-[400]">
            {{ displayDescription }}
          </p>
        </div>
        <div v-if="iconUrl" class="block md:hidden self-end shrink-0 pt-2 w-[4.5rem] h-[4.5rem]">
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