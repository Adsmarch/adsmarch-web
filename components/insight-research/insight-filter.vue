<template>
    <div ref="containerRef" class="py-[3.5rem] md:py-[7.5rem]">
        <div 
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, ease: 'easeOut' } }"
            class="flex md:gap-[1.5rem] gap-[0.75rem] mb-[2rem] md:mb-[4rem]"
        >
            <h1 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
                {{ $t('insightFilter.title') }}
            </h1>
        </div>

        <div 
            v-motion
            :initial="{ opacity: 0, y: 30 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 700, delay: 150, ease: 'easeOut' } }"
            class="border-t border-b border-[#454C5F] my-[2rem] md:my-[4rem]"
        >
            <div class="flex items-center justify-between md:py-[2rem] py-[1.25rem]">
                <button type="button" @click="expanded = !expanded"
                    class="flex items-center md:gap-[0.5rem] gap-[0.25rem] text-white text-[1rem] md:text-[1.5rem]">
                    <span class="w-[1rem] md:w-[1.75rem] text-center leading-none">{{ expanded ? '—' : '+' }}</span>
                    <span>{{ $t('insightFilter.filter') }}</span>
                    <span v-if="!expanded && selected.length" class="text-[#7D86A1]">({{ selected.length }})</span>
                </button>

                <div class="relative">
                    <button type="button" @click="sortOpen = !sortOpen"
                        class="flex items-center gap-[0.5rem] text-[1rem] md:text-[1.5rem]">
                        <span class="text-[#7D86A1]">{{ $t('insightFilter.sortBy') }}</span>
                        <span class="text-white">{{ $t(`insightFilter.sortOptions.${sortBy}`) }}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none"
                            class="text-[#7D86A1] transition-transform duration-200"
                            :class="sortOpen ? 'rotate-180' : ''">
                            <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </button>

                    <div v-if="sortOpen"
                        class="absolute right-0 top-full mt-[0.5rem] z-20 min-w-[7.5rem] bg-[#131416] border border-[#454C5F] rounded-[0.25rem] py-[0.5rem]">
                        <button v-for="opt in sortOptions" :key="opt" type="button" @click="setSort(opt)"
                            class="w-full text-left px-[1rem] py-[0.5rem] text-[0.875rem] transition-colors"
                            :class="sortBy === opt ? 'text-[#0043FF]' : 'text-white hover:bg-[#1A1B1E]'">
                            {{ $t(`insightFilter.sortOptions.${opt}`) }}
                        </button>
                    </div>
                </div>
            </div>

            <div v-if="expanded" class="pb-[1.25rem] md:pb-[2rem] pt-[1.25rem] md:pt-[2rem] border-t border-[#454C5F]">
                <div v-if="categoriesLoading" class="flex flex-wrap gap-[0.75rem] md:gap-[1.5rem] animate-pulse">
                    <div v-for="n in 4" :key="'sk-cat-' + n" class="h-[2.375rem] md:h-[2.875rem] w-[6rem] bg-[#26282C] rounded-[0.25rem]"></div>
                </div>

                <div v-else class="flex flex-wrap gap-[0.75rem] md:gap-[1.5rem]">
                    <button
                    v-for="cat in categories"
                    :key="cat.value"
                    type="button"
                    @click="toggleCategory(cat.value)"
                    class="px-[1rem] py-[0.5rem] rounded-[0.25rem] text-[0.875rem] md:text-[1.25rem] transition-colors font-[400] cursor-pointer"
                    :class="pendingSelected.includes(cat.value) ? 'bg-[#0043FF] text-white' : 'bg-[#131416] text-white hover:bg-[#0043FF]'"
                    >
                    {{ getCategoryLabel(cat) }}
                    </button>
                </div>

                <div class="grid grid-cols-2 md:flex md:justify-end md:gap-[1.3125rem] gap-[0.75rem] mt-[2rem]">
                    <button type="button" @click="clearAll"
                    class="h-[2.5rem] px-[1.5rem] bg-[#26282C] text-white text-[0.875rem] md:text-[1.25rem] font-[600] rounded-[0.25rem] hover:bg-[#33363B] transition-colors cursor-pointer">
                    {{ $t('insightFilter.clearAll') }}
                    </button>
                    <button type="button" @click="applyFilter"
                    class="h-[2.5rem] px-[1.5rem] bg-[#0043FF] text-white text-[0.875rem] md:text-[1.25rem] font-[600] rounded-[0.25rem] hover:bg-[#103C93] active:scale-[0.98] transition cursor-pointer">
                    {{ $t('insightFilter.showResults') }}
                    </button>
                </div>
                </div>
            </div>

        <div v-if="loading" class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-y-[2rem] md:gap-x-[1.5rem] md:items-start animate-pulse">
            <div 
                v-for="i in 6" 
                :key="i"
                class="flex flex-col justify-between h-full insight-card bg-[#131416] p-[1rem] md:p-0 rounded-[0.25rem] md:rounded-none md:bg-transparent md:relative md:border-b md:border-[#454C5F] md:pb-[2rem]"
            >
                <div class="flex flex-col flex-1">
                    <div class="flex items-center justify-between mb-[1rem]">
                        <div class="h-[1.125rem] bg-[#26282C] rounded-[2px] w-[5rem]"></div>
                        <div class="h-[1rem] bg-[#26282C] rounded-[2px] w-[5.625rem]"></div>
                    </div>

                    <div class="space-y-[0.5rem] mb-[1rem]">
                        <div class="h-[1.5rem] md:h-[1.75rem] bg-[#26282C] rounded-[0.25rem] w-[95%]"></div>
                        <div class="h-[1.5rem] md:h-[1.75rem] bg-[#26282C] rounded-[0.25rem] w-[65%]"></div>
                    </div>

                    <div class="space-y-[0.375rem] mb-[1.5rem] flex-1">
                        <div class="h-[0.875rem] md:h-[1rem] bg-[#26282C] rounded-[2px] w-full"></div>
                        <div class="h-[0.875rem] md:h-[1rem] bg-[#26282C] rounded-[2px] w-[90%]"></div>
                        <div class="h-[0.875rem] md:h-[1rem] bg-[#26282C] rounded-[2px] w-[40%]"></div>
                    </div>

                    <div class="flex items-center justify-between mb-[1.25rem]">
                        <div class="h-[0.875rem] bg-[#26282C] rounded-[2px] w-[4.375rem]"></div>
                        <div class="h-[0.875rem] bg-[#26282C] rounded-[2px] w-[3.75rem]"></div>
                    </div>
                </div>

                <div class="w-full aspect-[16/9] bg-[#26282C] rounded-[0.25rem]"></div>
            </div>
        </div>

        <div v-else-if="visibleList.length > 0" class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-y-[2rem] md:items-start md:gap-x-[1.5rem]"
            :class="{'mt-[7.5rem]': sortOpen}"
        >
            <NuxtLink 
                v-for="(item, index) in visibleList" 
                :key="item.id" 
                :to="localePath(`/articles/${item.slug || item.id}`)"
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
                class="flex flex-col justify-between h-full insight-card group bg-[#131416] rounded-[0.25rem] md:rounded-none md:bg-transparent md:relative"
            >
                <InsightItem :item="item" />
            </NuxtLink>
        </div>

        <hr class="border-[#454C5F] my-[2rem] md:hidden">
        <div v-if="totalPages > 1" class="flex items-center justify-center gap-[0.5rem] md:gap-[1rem] mt-[2.5rem] md:mt-[4rem]">
            <button
                type="button"
                @click="handlePageChange(page - 1)"
                :disabled="page <= 1 || loading"
                aria-label="Previous page"
                class="group w-8 h-8 xl:w-12 xl:h-12 flex items-center justify-center transition cursor-pointer focus:outline-none rounded-[0.25rem]"
            >
                <svg data-v-35d9e7ef="" class="w-full h-full" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect data-v-35d9e7ef="" width="64" height="64" rx="4" fill="#131416" class="transition-colors duration-200 group-hover:fill-[#103C93]"></rect><path data-v-35d9e7ef="" d="M20.2679 30.7622H48L47.9646 33.2021H20.2351L27.0324 40H23.9912L16 32.0174L24.0265 24H26.997L20.2679 30.7622Z" fill="#7D86A1" class="transition-colors duration-200 group-hover:fill-white"></path></svg>
            </button>

            <template v-for="(item, idx) in paginationItems" :key="'page-' + idx">
                <span
                    v-if="item === '...'"
                    class="w-8 h-8 xl:w-12 xl:h-12 flex items-center justify-center text-[#FFFFFF] text-[0.875rem] md:text-[1.25rem] select-none"
                >
                    ...
                </span>
                <button
                    v-else
                    type="button"
                    @click="handlePageChange(item)"
                    :disabled="loading"
                    class="w-8 h-8 xl:w-12 xl:h-12 flex items-center justify-center text-[0.875rem] md:text-[1.25rem] font-[600] transition-colors cursor-pointer"
                    :class="page === item
                        ? ' text-[#0043FF] hover:text-[#0043FF]'
                        : 'text-white'"
                >
                    {{ item }}
                </button>
            </template>

            <button
                type="button"
                @click="handlePageChange(page + 1)"
                :disabled="page >= totalPages || loading"
                aria-label="Next page"
                class="group w-8 h-8 xl:w-12 xl:h-12 flex items-center justify-center transition cursor-pointer focus:outline-none rounded-[0.25rem]"
            >
               <svg data-v-35d9e7ef="" class="w-full h-full" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect data-v-35d9e7ef="" width="64" height="64" rx="4" fill="#0043FF" class="transition-colors duration-200 group-hover:fill-[#103C93]"></rect><path data-v-35d9e7ef="" d="M44.7321 30.7622H17L17.0354 33.2021H44.7649L37.9676 40H41.0088L49 32.0174L40.9735 24H38.003L44.7321 30.7622Z" fill="white"></path></svg>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
const { t, locale } = useI18n()
import InsightItem from './insight-item.vue'

const { $pb } = useNuxtApp()
const localePath = useLocalePath()

const containerRef = ref(null)

const sortOptions = ['featured', 'latest', 'hottest']
const categories = ref([])
const categoriesLoading = ref(false)

const expanded = ref(false)
const sortOpen = ref(false)
const sortBy = ref('latest')
const selected = ref([])
const pendingSelected = ref([])

const rawList = ref([])
const page = ref(1)
const totalPages = ref(1)
const loading = ref(false)

const perPage = 6

function isZhLocale() {
    return String(locale.value || '').toLowerCase().startsWith('zh')
}

function formatFallbackText(val = '') {
    return String(val)
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, ch => ch.toUpperCase())
}

function getCategoryLabel(cat) {
    if (!cat) return ''
    if (typeof cat === 'object') {
        if (isZhLocale()) {
            return (cat.zh && cat.zh.trim()) || formatFallbackText(cat.value)
        }
        return formatFallbackText(cat.value)
    }
    return formatFallbackText(cat)
}

async function fetchCategories() {
    categoriesLoading.value = true
    const map = new Map()

    try {
        const publishedItems = await $pb.collection('blogs').getFullList({
            filter: 'status = "published"',
            fields: 'category,category_zh',
            requestKey: null
        })

        publishedItems.forEach(item => {
            const value = typeof item?.category === 'string' ? item.category.trim() : ''
            if (!value) return

            const zh = typeof item?.category_zh === 'string' ? item.category_zh.trim() : ''
            if (!map.has(value)) {
                map.set(value, { value, zh })
            } else if (zh && !map.get(value).zh) {
                map.get(value).zh = zh
            }
        })

        categories.value = Array.from(map.values())

        const validValues = new Set(categories.value.map(c => c.value))
        selected.value = selected.value.filter(v => validValues.has(v))
        pendingSelected.value = pendingSelected.value.filter(v => validValues.has(v))
    } catch (e) {
        console.error('获取分类列表失败:', e)
    } finally {
        categoriesLoading.value = false
    }
}

async function fetchBlogs(targetPage = 1) {
    loading.value = true

    try {
        let filterStr = 'status = "published"'

        if (selected.value.length > 0) {
            const catFilters = selected.value
                .map(c => `category = "${String(c).replace(/"/g, '\\"')}"`)
                .join(' || ')
            filterStr += ` && (${catFilters})`
        }

        let sortStr = '-publish_date'
        if (sortBy.value === 'featured') {
            sortStr = '-is_featured,-publish_date'
        } else if (sortBy.value === 'latest') {
            sortStr = '-publish_date'
        } else if (sortBy.value === 'hottest') {
            sortStr = '-views'
        }

        const resultList = await $pb.collection('blogs').getList(targetPage, perPage, {
            filter: filterStr,
            sort: sortStr,
            requestKey: null
        })

        rawList.value = resultList.items
        page.value = resultList.page || targetPage
        totalPages.value = resultList.totalPages || 1
    } catch (e) {
        console.error('获取博客列表失败:', e)
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchCategories()
    fetchBlogs(1)
})

watch(sortBy, () => {
    fetchBlogs(1)
})

const visibleList = computed(() => {
    const isEn = locale.value === 'en'
    return rawList.value.map(r => ({
        id: r.id,
        slug: r.slug,
        date: r.publish_date || r.created,
        category: r.category,
        category_zh: r.category_zh || '',
        title: isEn && r.title_en ? r.title_en : r.title,
        shortdesc: isEn && r.shortdesc_en ? r.shortdesc_en : r.shortdesc,
        author: isEn && r.author_en ? r.author_en : r.author,
        is_featured: r.is_featured || false,
        views: r.views || 0,
        image: r.cover_image
            ? `https://admins.adsmarch.cn/api/files/${r.collectionId}/${r.id}/${r.cover_image}`
            : ''
    }))
})

const paginationItems = computed(() => {
    const total = totalPages.value
    const current = page.value

    if (total <= 5) {
        return Array.from({ length: total }, (_, i) => i + 1)
    }

    if (current < 3) {
        return [1, 2, 3, '...', total]
    }

    if (current >= total - 2) {
        return [1, '...', total - 2, total - 1, total]
    }

    return [current - 1, current, current + 1, '...', total]
})

async function handlePageChange(targetPage) {
    if (loading.value || targetPage === page.value || targetPage < 1 || targetPage > totalPages.value) return
    await fetchBlogs(targetPage)

    if (containerRef.value && import.meta.client) {
        const top = containerRef.value.getBoundingClientRect().top + window.scrollY - 80
        window.scrollTo({ top, behavior: 'smooth' })
    }
}

function setSort(opt) {
    sortBy.value = opt
    sortOpen.value = false
}

function toggleCategory(catValue) {
    const i = pendingSelected.value.indexOf(catValue)
    if (i >= 0) pendingSelected.value.splice(i, 1)
    else pendingSelected.value.push(catValue)
}

function clearAll() {
    pendingSelected.value = []
}

function applyFilter() {
    selected.value = [...pendingSelected.value]
    expanded.value = false
    fetchBlogs(1)
}
</script>

<style scoped>
@media screen and (min-width: 1024px) {
    .insight-card:nth-child(3n) :deep(.col-line),
    .insight-card:last-child :deep(.col-line) {
        display: none;
    }
}
@media screen and (min-width: 768px) and (max-width: 1023px) {
    .insight-card:nth-child(2n){
        padding-right: 0;
    }
    .insight-card:nth-child(2n) :deep(.col-line),
    .insight-card:last-child :deep(.col-line) {
        display: none;
    }
}
</style>
