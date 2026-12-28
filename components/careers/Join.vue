<template>
    <div class="pt-[3.5rem] md:pt-[3rem] lg:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] pb-[0] md:pb-[0]">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-[2rem] lg:gap-[4rem]">
            
            <div 
                v-motion
                :initial="{ opacity: 0, y: 40 }"
                :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, ease: 'easeOut' } }"
                class="flex-1 flex flex-col max-w-[60rem]"
            >
                <div class="flex items-start gap-3 md:gap-6 mb-[2rem] md:mb-[2.375rem] lg:mb-[2.625rem] xl:mb-[3rem] 2xl:mb-[3.25rem] 3xl:mb-[4rem]">
                    <h1 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
                        {{ $t('careers.join.title') }}
                    </h1>
                </div>

                <p class="text-[1rem] md:text-[1.25rem] xl:text-[1.5625rem] font-semibold leading-[1.5] text-[#454C5F] mb-[1.5rem] md:mb-[2rem]">
                    {{ $t('careers.join.desc') }}
                </p>

                <div>
                    <NuxtLink :to="localePath('/jobs')"
                        class="inline-flex items-center justify-center gap-2 md:gap-1 xl:gap-2 px-4 py-2.5 3xl:px-8 3xl:py-4 bg-[#0043FF] text-white text-[0.875rem] md:text-[0.5rem] lg:text-[0.6625rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] font-semibold rounded hover:bg-[#103C93] transition-colors duration-200 w-[9rem] md:w-[6rem] lg:w-[8rem] xl:w-[10rem] 2xl:w-[12rem] 3xl:w-[15rem] h-[2.5rem] md:h-[1.6rem] lg:h-[2.1331rem] xl:h-[2.6669rem] 2xl:h-[3.2rem] 3xl:h-[4rem]">
                        <span>{{ $t('careers.join.button') }}</span>
                        <svg width="6" height="12" viewBox="0 0 6 12" fill="none" class="w-1.5 h-2.5 sm:w-2 sm:h-3 ml-1">
                            <path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"/>
                        </svg>
                    </NuxtLink>
                </div>
            </div>

            <div 
                v-motion
                :initial="{ opacity: 0, scale: 0.95, y: 30 }"
                :visible-once="{ opacity: 1, scale: 1, y: 0, transition: { duration: 800, delay: 200, ease: 'easeOut' } }"
                class="flex justify-end shrink-0"
            >
                <img :src="mascotImage" alt="Hello Mascot" class="w-[9.75rem] sm:w-[13.75rem] lg:w-[17.5rem] xl:w-[22.6875rem] h-auto object-contain select-none" loading="lazy" />
            </div>

        </div>
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import mascotImg from '~/assets/image/hello_mascot_1.png'
const { locale } = useI18n()
const localePath = useLocalePath()

const mascotImage = mascotImg
</script>

<style scoped>
</style>