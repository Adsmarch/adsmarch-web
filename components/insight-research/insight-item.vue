<template>
    <div v-if="loading" class="w-full animate-pulse bg-[#131416] p-5 rounded-[0.25rem] md:bg-transparent md:p-0 md:border-l-[1px] md:border-[#454C5F] md:px-[1.5rem] md:py-[2rem]">
        <div class="md:hidden flex flex-col justify-between h-[11.25rem]">
            <div class="flex justify-between items-center">
                <div class="w-4 h-4 bg-[#282B33] rounded"></div>
                <div class="w-5 h-5 bg-[#282B33] rounded"></div>
            </div>
            <div class="space-y-2 mt-4">
                <div class="w-16 h-4 bg-[#282B33] rounded"></div>
                <div class="w-full h-6 bg-[#282B33] rounded"></div>
                <div class="w-3/4 h-6 bg-[#282B33] rounded"></div>
            </div>
            <div class="w-24 h-3 bg-[#282B33] rounded mt-4"></div>
        </div>

        <div class="hidden md:flex flex-col justify-between h-full">
            <div class="flex justify-between items-center mb-8">
                <div class="w-5 h-5 bg-[#282B33] rounded"></div>
                <div class="w-20 h-4 bg-[#282B33] rounded"></div>
            </div>
            <div class="space-y-3">
                <div class="w-20 h-5 bg-[#282B33] rounded"></div>
                <div class="w-full h-8 bg-[#282B33] rounded"></div>
                <div class="w-2/3 h-8 bg-[#282B33] rounded"></div>
            </div>
            <div class="w-full aspect-[4.9/3.3] bg-[#282B33] rounded mt-8"></div>
        </div>
    </div>

    <div
        v-else
        class="flex flex-col justify-between h-full px-[1rem] py-[1.5rem] transition-all duration-300 md:p-0 md:group-hover:bg-[#131416] md:px-[1.5rem] md:py-[2rem] md:group-hover:rounded-[0.25rem] bg-[#131416] rounded-[0.25rem] md:rounded-[2px]">

        <div class="flex flex-col justify-between md:hidden w-full">
            <div v-if="!styleCardTwo && formattedDate" class="text-white text-[0.75rem] leading-none font-[600] text-right"
                :class="hideMobileImage ? '' : 'mb-[2rem]'">
                {{ formattedDate }}
            </div>
            <div v-if="styleCardTwo" class="flex items-center justify-between " :class="styleCardTwo ? 'mb-[0.75rem]' : 'my-[1.5rem]'">
                <span></span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" class="w-[1.5rem] h-[1.5rem]">
                    <path d="M29 28.3812H27.2496V5.98803L4.23761 29L3 27.7624L26.012 4.75043H3.6188V3H28.1248L29 3.87521V28.3812Z" fill="#0043FF" />
                </svg>
            </div>
            <p v-if="displayCategory" class=" text-[1rem] font-[600] mb-[0.5rem]" :class="styleCardTwo ? 'text-[#7D86A1]' : 'text-[#0043FF]'">
                {{ displayCategory }}
            </p>

            <h3 class="text-white text-[1.5rem] font-[600] leading-[1.2] mb-[0.5rem]">
                {{ item?.title }}
            </h3>
            <div v-if="styleCardTwo && formattedDate" class="text-[#7D86A1] text-[0.75rem] leading-none font-[600] text-left"
                :class="hideMobileImage ? '' : 'mb-[2rem]'">
                {{ formattedDate }}
            </div>
            <div v-if="!styleCardTwo" class="flex items-center my-[1.5rem]" :class="styleCardTwo ? 'justify-between' : 'justify-start'">
                <span></span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" class="w-[1.5rem] h-[1.5rem]">
                    <path d="M29 28.3812H27.2496V5.98803L4.23761 29L3 27.7624L26.012 4.75043H3.6188V3H28.1248L29 3.87521V28.3812Z" fill="#0043FF" />
                </svg>
            </div>
            <img v-if="!hideMobileImage" :src="item?.image || fallbackImage" :alt="item?.title" loading="lazy"
                class="w-full object-cover object-left rounded-[0.25rem] aspect-[9/3.83]" />
        </div>

        <div class="hidden md:flex flex-col justify-between h-full">         
            <div  class="flex items-center justify-between md:mb-[4.5rem] md:group-hover:mb-[1.875rem] transition-[margin] duration-300">
                <span></span>
                <span class="text-[#fff] md:text-[#7D86A1] md:text-[1.25rem] text-[0.75rem] group-hover:text-[#fff] leading-none font-[600]">
                    {{ formattedDate }}
                </span>
            </div>

            <div>
                <p class="text-[#0043FF] text-[1.125rem] md:text-[1.25rem] lg:text-[1.5rem] font-[600]">
                    {{ displayCategory }}
                </p>
                <div class="relative pb-[1.5rem] md:pb-0">
                    <h3 class="text-white text-[1.25rem] md:text-[1.5rem] lg:text-[1.625rem] xl:text-[1.75rem] 2xl:text-[1.875rem] 3xl:text-[2rem] font-[600] leading-[120%] mt-[0.5rem] md:mt-[0.75rem] line-clamp-2">
                        {{ item?.title }}
                    </h3>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"
                        class="absolute top-full left-0 mt-[0.5rem] md:mt-[2.5rem] w-[1.25rem] h-[1.25rem] md:w-[1.625rem] md:h-[1.625rem] transition-all duration-300 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0">
                        <path
                            d="M29 28.3812H27.2496V5.98803L4.23761 29L3 27.7624L26.012 4.75043H3.6188V3H28.1248L29 3.87521V28.3812Z"
                            fill="#0043FF" />
                    </svg>
                </div>

                <img :src="item?.image || fallbackImage" :alt="item?.title" loading="lazy"
                    class="w-full object-cover object-left rounded-[0.25rem] mt-[1.5rem] md:mt-[4rem] pt-[2rem] md:pt-0 aspect-[9/3.83] md:group-hover:mt-[6.25rem] transition-[margin] duration-300" />
            </div>
        </div>

    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    item: {
        type: Object,
        default: () => ({})
    },
    loading: {
        type: Boolean,
        default: false
    },
    hideMobileImage: {
        type: Boolean,
        default: false
    },
    styleCardTwo: {
        type: Boolean,
        default: false
    }
})

const { locale } = useI18n()

const fallbackImage = 'https://via.placeholder.com/600x400/131416/ffffff?text=AdsMarch'

const displayCategory = computed(() => {
    const rawCat = String(props.item?.category || '').trim()
    const zhCat = String(props.item?.category_zh || '').trim()
    const isZh = String(locale.value || '').toLowerCase().startsWith('zh')

    if (isZh && zhCat) {
        return zhCat
    }
    if (!rawCat) return zhCat

    return rawCat
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, ch => ch.toUpperCase())
})

const formattedDate = computed(() => {
    if (!props.item?.date) return ''
    
    try {
        const d = new Date(props.item.date)
        if (isNaN(d.getTime())) return props.item.date
        
        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        
        return `${year}/${month}/${day}`
    } catch (e) {
        return props.item.date
    }
})
</script>