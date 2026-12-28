<template>
    <div class="pt-[3.5rem] md:pt-[3rem] lg:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] pb-[0] md:pb-[0]">
        <div 
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
            class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pt-[0] md:pt-[3rem] lg:pt-[5rem] 2xl:pt-[6rem] 3xl:pt-[7.5rem] mb-[2rem] 3xl:mb-[3rem]"
        >
            <div class="flex items-start gap-3 xl:gap-6">
                <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
                    {{ $t('careers.recruitItem.title') }}
                </h2>
            </div>
        </div>

        <div v-if="!loading && visibleList.length > 0">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <NuxtLink 
                    v-for="(item, index) in visibleList" 
                    :key="item.id"
                    :to="{ 
                        path: localePath(`/articles/${item.slug || item.id}`), 
                        query: { collection: 'recruit_blogs' } 
                    }"
                    v-motion
                    :initial="{ opacity: 0, y: 40 }"
                    :visible-once="{ 
                        opacity: 1, 
                        y: 0, 
                        transition: { 
                            duration: 600, 
                            delay: (index % 3) * 120,
                            ease: 'easeOut' 
                        } 
                    }"
                    class="group bg-[#F2F4F7] md:bg-white md:border-l md:border-[#D9DDE8] p-4 mb-3 md:px-4 md:py-6 xl:px-6 xl:py-8 flex flex-col justify-between transition cursor-pointer relative"
                >
                    <div>
                        <div class="w-full aspect-[9/3.83] rounded-[0.25rem] overflow-hidden mb-3 xl:mb-8 bg-[#E5E9F0]">
                            <img 
                                :src="item.image || fallbackImage" 
                                :alt="item.title" 
                                class="w-full h-full object-cover transition duration-500 group-hover:scale-105" 
                                loading="lazy" 
                            />
                        </div>

                        <div class="flex items-start gap-3 flex-col">
                            <h3 class="text-[1.25rem] md:text-[0.8rem] lg:text-[1.0625rem] xl:text-[1.3125rem] 2xl:text-[1.6rem] 3xl:text-[2rem] font-semibold leading-[1.2] text-[#131416] group-hover:text-[#0043FF] transition line-clamp-2">
                                {{ item.title }}
                            </h3>
                        </div>
                    </div>

                    <div class="flex justify-start mt-4 md:mt-8 xl:mt-12">
                        <div class="rounded flex items-center justify-center transition group-hover:translate-x-2 group-hover:-translate-y-1">
                           <svg width="32" height="32" viewBox="0 0 32 32" fill="none" class="w-5 h-5 md:w-6 md:h-6 xl:w-8 xl:h-8">
                                <path d="M29 28.3812H27.2496V5.98803L4.23761 29L3 27.7624L26.012 4.75043H3.6188V3H28.1248L29 3.87521V28.3812Z" fill="#0043FF"/>
                            </svg>
                        </div>
                    </div>
                </NuxtLink>
            </div>

            <div v-if="hasMore" class="flex justify-center mt-[1.5rem] md:mt-[2rem]">
                <button 
                    type="button" 
                    @click="loadMore"
                    :disabled="loadingMore"
                    class="px-4 py-2.5 3xl:px-8 3xl:py-4 w-[9rem] md:w-[6rem] lg:w-[8rem] xl:w-[10rem] 2xl:w-[12rem] 3xl:w-[15rem] h-[2.5rem] md:h-[1.6rem] lg:h-[2.1331rem] xl:h-[2.6669rem] 2xl:h-[3.2rem] 3xl:h-[4rem] bg-[#0043FF] text-white text-[0.875rem] md:text-[0.5rem] lg:text-[0.6625rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] font-[600] rounded-[0.25rem] hover:bg-[#103C93] disabled:cursor-not-allowed"
                >
                    {{ loadingMore ? $t('insights.loading') : $t('insights.loadMore') }}
                </button>
            </div>
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
            <div 
                v-for="i in 3" 
                :key="i"
                v-motion
                :initial="{ opacity: 0, y: 30 }"
                :visible-once="{ 
                    opacity: 1, 
                    y: 0, 
                    transition: { 
                        duration: 500, 
                        delay: (i - 1) * 100, 
                        ease: 'easeOut' 
                    } 
                }"
                class="p-4 bg-[#F2F4F7] md:bg-white rounded-[0.25rem]"
            >
                <div class="w-full aspect-[16/10] bg-[#E5E9F0] rounded-[0.25rem] mb-5"></div>
                <div class="h-[1.5rem] bg-[#E5E9F0] rounded-[0.25rem] w-[80%] mb-2"></div>
                <div class="h-[1.5rem] bg-[#E5E9F0] rounded-[0.25rem] w-[50%]"></div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const { $pb } = useNuxtApp()
const { t, locale } = useI18n()
const localePath = useLocalePath()

const rawList = ref([])
const loading = ref(false)
const loadingMore = ref(false)
const page = ref(1)
const totalPages = ref(1)
const fallbackImage = 'https://via.placeholder.com/600x400/131416/ffffff?text=AdsMarch'

async function fetchBlogs(isLoadMore = false) {
    if (isLoadMore) {
        loadingMore.value = true
    } else {
        loading.value = true
    }

    try {
        const targetPage = isLoadMore ? page.value + 1 : 1
        const result = await $pb.collection('recruit_blogs').getList(targetPage, 3, {
            filter: 'status = "published"',
            sort: '-top,-publish_date',
            requestKey: null
        })
        
        if (isLoadMore) {
            rawList.value = [...rawList.value, ...result.items]
            page.value = targetPage 
        } else {
            rawList.value = result.items
            page.value = 1
        }
        totalPages.value = result.totalPages
    } catch (e) {
        console.error('获取博客列表失败:', e)
    } finally {
        if (isLoadMore) {
            loadingMore.value = false
        } else {
            loading.value = false
        }
    }
}

onMounted(() => {
    fetchBlogs(false)
})

const visibleList = computed(() => {
    const isEn = locale.value === 'en'
    return rawList.value.map(r => ({
        id: r.id,
        slug: r.slug,
        title: isEn && r.title_en ? r.title_en : r.title,
        image: r.cover_image 
            ? `https://admins.adsmarch.cn/api/files/${r.collectionId}/${r.id}/${r.cover_image}`
            : ''
    }))
})

const hasMore = computed(() => page.value < totalPages.value)

function loadMore() {
    if (loadingMore.value || loading.value) return
    if (hasMore.value) {
        fetchBlogs(true)
    }
}
</script>

<style scoped>
</style>
