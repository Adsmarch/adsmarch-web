<template>
    <div class="pt-[56px] md:pt-[48px] lg:pt-[64px] xl:pt-[80px] 2xl:pt-[96px] 3xl:pt-[120px] pb-[0] md:pb-[0]">
        <div 
            v-motion
            :initial="{ opacity: 0, y: 40 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 800, delay: 200, ease: 'easeOut' } }"
            class="bg-[#F2F4F7] rounded-[4px] md:rounded-[8px] py-8 px-5 md:p-12 xl:p-16 flex flex-col lg:flex-row items-start justify-between"
        >
            <div class="w-full md:w-1/2 flex flex-col justify-between h-[160px] lg:h-[240px]">
                <h2 class="text-[32px] md:text-[48px] font-semibold leading-[1.2]">
                    {{ $t('careers.contact.title') }}
                </h2>
                <div>
                    <span class="text-[24px] md:text-[32px] text-[#454C5F] font-semibold block mb-2 md:mb-3">
                        {{ $t('careers.contact.emailLabel') }}
                    </span>
                    <a 
                        href="mailto:hr@adsmarch.com" 
                        class="text-[24px] md:text-[32px] font-semibold text-[#0043FF] underline"
                    >
                        hr@adsmarch.com
                    </a>
                </div>
            </div>
            
            <div class="w-full h-[1px] lg:w-[1px] lg:h-[240px] bg-[#E5E9F2] my-8 md:my-12 lg:my-0"></div>

            <div class="w-full md:w-1/2 flex items-center justify-start md:justify-center gap-8 md:gap-20 h-[160px] lg:h-[240px]">
                <div class="flex flex-col items-start">
                    <div class="w-[120px] h-[120px] md:w-[164px] md:h-[164px] bg-white rounded-[4px] md:rounded-[8px] flex items-center justify-center">
                        <img :src="wechatQr" :alt="$t('careers.contact.wechatLabel')"
                          loading="lazy"
                          decoding="async"
                        class="w-full h-full object-contain select-none" 
                        draggable="false" />
                    </div>
                    <p class="text-[20px] md:text-[24px] text-[#454C5F] font-semibold mt-3 md:mt-6 w-full text-center">
                        {{ $t('careers.contact.wechatLabel') }}
                    </p>
                </div>
                
                <div class="flex flex-col items-start">
                    <div class="w-[120px] h-[120px] md:w-[164px] md:h-[164px] bg-white rounded-[4px] md:rounded-[8px] flex items-center justify-center">
                        <img :src="xiaohongshuQr" :alt="$t('careers.contact.xiaohongshuLabel')"
                          loading="lazy"
                          decoding="async"
                        class="w-full h-full object-contain select-none" 
                        draggable="false" />
                    </div>
                    <p class="text-[20px] md:text-[24px] text-[#454C5F] font-semibold mt-3 md:mt-6 w-full text-center">
                        {{ $t('careers.contact.xiaohongshuLabel') }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

import wechatQr from '~/assets/image/wechatLabel.png'
import xiaohongshuQr from '~/assets/image/xiaohongshuLabel.png'

const { t } = useI18n()
</script>

<style scoped>
</style>