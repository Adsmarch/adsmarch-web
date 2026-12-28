<template>
  <header class="sticky top-0 z-50 bg-black text-white shadow-[0_2px_8px_0_#5258701F] w-full">
    <div class="w-full max-w-site mx-auto 
    px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem]
    h-[4rem] md:h-[2.4rem] lg:h-[3.2rem] xl:h-[4rem] 2xl:h-[4.8rem] 3xl:h-[6rem]
    flex items-center justify-between gap-4">

      <NuxtLinkLocale to="/" class="flex items-center shrink-0">
        <img src="/logo.svg" alt="AdsMarch Logo" class="h-6 md:h-4 lg:h-[1.3313rem] xl:h-[1.6669rem] 2xl:h-8 3xl:h-10 w-auto" />
      </NuxtLinkLocale>

      <div class="flex items-center space-x-4 xl:space-x-8 md:gap-[3rem] lg:gap-[4rem] xl:gap-[5rem] 2xl:gap-[6rem] 3xl:gap-[7.5rem] h-full">
        
        <nav class="hidden md:flex items-center space-x-6 2xl:space-x-10 h-full">
          <div 
            v-for="(item, index) in navList" 
            :key="index" 
            class="relative group h-full flex items-center cursor-pointer"
          >
            <NuxtLinkLocale 
              v-if="!item.children || item.children.length === 0" 
              :to="item.path" 
              class="group/nav flex items-center space-x-1.5 cursor-pointer transition"
            >
              <span class="text-[1rem] md:text-[0.5rem] lg:text-[0.6669rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] whitespace-nowrap font-[400] transition-colors duration-200"
                :class="isItemActive(item) ? 'text-[#0043FF]' : 'text-white group-hover/nav:text-[#0043FF]'">
                {{ item.title }}
              </span>
            </NuxtLinkLocale>

            <div 
              v-else 
              class="group/nav flex items-center space-x-1.5 cursor-pointer transition"
            >
              <span class="text-[1rem] md:text-[0.5rem] lg:text-[0.6669rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] whitespace-nowrap font-[400] transition-colors duration-200"
                :class="isItemActive(item) ? 'text-[#0043FF]' : 'text-white group-hover/nav:text-[#0043FF]'">
                {{ item.title }}
              </span>
            </div>

            <div 
                v-if="item.children && item.children.length > 0"
                class="absolute top-full left-0 -ml-3 2xl:-ml-5 3xl:-ml-4 md:w-24 lg:w-32 xl:w-40 2xl:w-52 3xl:w-60 bg-[#131416] backdrop-blur-md py-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-xl"
              >
              <!-- 二级菜单项：有 children 时右侧弹出三级菜单 -->
              <div
                v-for="(sub, subIdx) in item.children"
                :key="subIdx"
                class="relative group/sub"
              >
                <NuxtLinkLocale 
                  :to="sub.path"
                  class="flex items-center justify-between px-4 py-1.5 2xl:px-5 2xl:py-2 3xl:px-6 3xl:py-2.5 text-[1rem] md:text-[0.4375rem] lg:text-[0.6044rem] xl:text-[0.7063rem] 2xl:text-[0.875rem] 3xl:text-[1.125rem] text-white hover:text-[#0043FF] transition gap-2.5"
                >
                  <span>{{ sub.title }}</span>
                  <svg
                    v-if="sub.children && sub.children.length"
                    width="8" height="8" viewBox="0 0 8 8" fill="none"
                    class="shrink-0 opacity-60 group-hover/sub:opacity-100"
                  >
                    <path d="M3 1l3 3-3 3" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </NuxtLinkLocale>

                <!-- 三级菜单 -->
                <div
                  v-if="sub.children && sub.children.length > 0"
                  class="absolute top-0 left-full w-max min-w-[10rem] bg-[#131416] backdrop-blur-md py-3 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 shadow-xl"
                >
                  <NuxtLinkLocale 
                    v-for="(third, thirdIdx) in sub.children"
                    :key="thirdIdx"
                    :to="third.path"
                    class="block px-4 py-1.5 2xl:px-5 2xl:py-2 3xl:px-6 3xl:py-2.5 text-[1rem] md:text-[0.4375rem] lg:text-[0.6044rem] xl:text-[0.7063rem] 2xl:text-[0.875rem] 3xl:text-[1.125rem] text-white hover:text-[#0043FF] transition whitespace-nowrap"
                  >
                    {{ third.title }}
                  </NuxtLinkLocale>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div class="flex items-center space-x-3 xl:space-x-6 shrink-0 h-full">
          <NuxtLinkLocale 
            to="/contact" 
            class="hidden md:inline-flex items-center leading-none justify-center gap-2 px-4 py-2 md:px-2 md:py-1.2 lg:px-2.5 lg:py-[0.4rem] xl:px-[0.8313rem] xl:py-2 2xl:px-[1rem] 2xl:py-[0.6rem] 3xl:px-[1.25rem] 3xl:py-[0.75rem] text-[0.75rem] md:text-[0.5rem] lg:text-[0.6625rem] xl:text-[0.8313rem] 2xl:text-[1rem]  3xl:text-[1.25rem] font-semibold bg-[#0043FF] text-white rounded hover:bg-[#103C93] transition whitespace-nowrap h-[1.5rem] md:h-[1rem] lg:h-[1.3125rem] xl:h-[1.6625rem] 2xl:h-[2rem] 3xl:h-[2.5rem]"
          >
            {{ $t('nav.contact') }}
            <svg width="6" height="12" viewBox="0 0 6 12" fill="none" class="w-1 h-2 xl:w-[0.3rem] xl:h-[0.6rem] 2xl:w-[0.375rem] 2xl:h-[0.75rem]">
              <path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"/>
            </svg>
          </NuxtLinkLocale>

          <div class="hidden md:flex items-center relative group h-full cursor-pointer">
            <button class="text-[1rem] md:text-[0.5rem] lg:text-[0.6669rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] text-[#7D86A1] flex items-center space-x-2 hover:text-[#0043FF] font-semibold focus:outline-none">
              <span>{{ currentLocaleName }}</span>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" class="transition-transform duration-200 group-hover:rotate-180">
                <path d="M9.9931 12.9921L4 9.54386L4 7L10 10.4522L16 7L16 9.54386L10.0069 12.9921L10.0069 13L10 12.996L9.9931 13L9.9931 12.9921Z" fill="currentColor"/>
              </svg>
            </button>

            <div class="absolute top-full left-0 -ml-3 2xl:-ml-5 3xl:-ml-4 w-auto lg:w-24 xl:w-28 2xl:w-32 3xl:w-36 bg-[#131416] backdrop-blur-md py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-xl">
            <button 
              @click="setLocale('zh')" 
              class="w-full flex items-center  px-4 py-1.5 2xl:px-5 2xl:py-2 3xl:px-6 3xl:py-2.5 text-[1rem] md:text-[0.4375rem] lg:text-[0.6044rem] xl:text-[0.7063rem] 2xl:text-[0.875rem] 3xl:text-[1.125rem] text-white hover:text-[#0043FF] transition group/lang gap-2.5"
            >
              <span>中文</span>
            </button>
            <button 
              @click="goGlobalSite" 
              class="w-full flex items-center  px-4 py-1.5 2xl:px-5 2xl:py-2 3xl:px-6 3xl:py-2.5 text-[1rem] md:text-[0.4375rem] lg:text-[0.6044rem] xl:text-[0.7063rem] 2xl:text-[0.875rem] 3xl:text-[1.125rem] text-white hover:text-[#0043FF] transition group/lang gap-2.5"
            >
              <span>English</span>
            </button>
          </div>
          </div>
        </div>

        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden p-2 text-gray-300 hover:text-white focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg v-if="!isMobileMenuOpen" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 4.5H21M3 12H21M3 19.5H15" stroke="white" stroke-width="2"/>
          </svg>
          <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 3.92847L12.9285 12L21 20.0715L20.0715 21L12 12.9285L3.92847 21L3 20.0715L11.0715 12L3 3.92847L3.92847 3L12 11.0715L20.0715 3L21 3.92847Z" fill="white"/>
          </svg>      
        </button>

        <NuxtLinkLocale 
          to="/contact" 
          class="md:hidden inline-flex items-center leading-none justify-center gap-1 px-2 text-sm font-semibold bg-[#0043FF] text-white hover:opacity-80 transition active:scale-95 whitespace-nowrap h-[1.5rem] rounded-[2px]"
        >
          {{ $t('nav.contact') }}
          <svg width="4" height="8" viewBox="0 0 4 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.99471 4.0046L1.6959 8L2.38419e-07 8L2.30146 4L2.38419e-07 -1.74846e-07L1.6959 -1.00715e-07L3.99471 3.9954L4 3.9954L3.99737 4L4 4.0046L3.99471 4.0046Z" fill="white"/>
          </svg>
        </NuxtLinkLocale>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div 
        v-if="isMobileMenuOpen" 
        class="xl:hidden fixed inset-x-0 top-[4rem] md:top-[2.4rem] lg:top-[3.2rem] xl:top-[4rem] bottom-0 h-[calc(100vh-4rem)] md:h-[calc(100vh-2.4rem)] lg:h-[calc(100vh-3.2rem)] xl:h-[calc(100vh-4rem)]  bg-[#131416] backdrop-blur-lg z-40 px-[0.9375rem] md:px-[2.5rem] py-8 flex flex-col justify-between"
      >
        <div class="flex-1 overflow-y-auto min-h-0 pr-1 space-y-8 pb-10">
          <div 
            v-for="(item, index) in navList" 
            :key="index"
            class="space-y-8"
          >
            <NuxtLinkLocale 
              v-if="!item.children || item.children.length === 0"
              :to="item.path"
              @click="isMobileMenuOpen = false"
              class="flex items-center justify-between text-base font-medium group cursor-pointer"
            >
              <div class="flex items-center gap-[0.375rem] text-[1.25rem]">
                <span class="transition-colors duration-200"
                  :class="isItemActive(item) ? 'text-[#0043FF]' : 'text-white group-hover:text-[#0043FF]'">{{ item.title }}</span>
              </div>
            </NuxtLinkLocale>
            <div 
              v-else
              @click="toggleSubMenu(index)"
              class="flex items-center justify-between text-base font-medium cursor-pointer"
            >
              <div class="flex items-center gap-[0.375rem] text-[1.25rem]">
                <span 
                  class="transition-colors duration-200"
                  :class="openSubMenuIndices.includes(index) ? 'text-[#0043FF]' : 'text-white'"
                >
                  {{ item.title }}
                </span>
              </div>

              <span>
                <svg v-if="openSubMenuIndices.includes(index)" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 11.25V12.75H3V11.25H21Z" fill="white"/>
                </svg>
                
                <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.4815 11.2264H3L3.01991 12.7513H18.5L14.7943 17H16.505L21 12.0109L16.4851 7H14.8142L18.4815 11.2264Z" fill="white"/>
                </svg>
              </span>
            </div>

            <div 
              v-if="item.children && openSubMenuIndices.includes(index)" 
              class="ml-4 space-y-4"
            >
              <!-- 二级菜单项，含三级时缩进显示 -->
              <div
                v-for="(sub, subIdx) in item.children"
                :key="subIdx"
                class="space-y-3"
              >
                <NuxtLinkLocale 
                  :to="sub.path"
                  @click="isMobileMenuOpen = false"
                  class="flex items-center gap-2 text-base text-white hover:text-[#0043FF] transition-colors"
                >
                  <span>{{ sub.title }}</span>
                </NuxtLinkLocale>

                <div v-if="sub.children && sub.children.length" class="ml-4 space-y-3">
                  <NuxtLinkLocale 
                    v-for="(third, thirdIdx) in sub.children"
                    :key="thirdIdx"
                    :to="third.path"
                    @click="isMobileMenuOpen = false"
                    class="block text-sm text-[#7D86A1] hover:text-[#0043FF] transition-colors"
                  >
                    {{ third.title }}
                  </NuxtLinkLocale>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-gray-800 shrink-0 bg-[#131416]">
          <div class="relative" ref="langContainerRef">
            <button 
              @click="isMobileLangOpen = !isMobileLangOpen"
              class="text-base text-[#7D86A1] flex items-center space-x-2 hover:text-[#0043FF] font-semibold focus:outline-none"
            >
              <span>{{ currentLocaleName }}</span>
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 20 20" 
                fill="none" 
                class="transition-transform duration-200"
                :class="{'rotate-180': isMobileLangOpen}"
              >
                <path d="M9.9931 12.9921L4 9.54386L4 7L10 10.4522L16 7L16 9.54386L10.0069 12.9921L10.0069 13L10 12.996L9.9931 13L9.9931 12.9921Z" fill="currentColor"/>
              </svg>
            </button>

            <div 
              v-if="isMobileLangOpen"
              class="absolute bottom-full left-0 mb-2 w-36 bg-[#131416] backdrop-blur-md py-3 shadow-xl rounded border border-gray-800/80 z-50"
            >
              <button 
                @click="setLocale('zh'); isMobileLangOpen = false" 
                class="w-full flex items-center px-4 py-2 text-sm text-white hover:text-[#0043FF] transition gap-2.5"
              >
                <span>中文</span>
              </button>
              <button 
                @click="goGlobalSite" 
                class="w-full flex items-center px-4 py-2 text-sm text-white hover:text-[#0043FF] transition gap-2.5"
              >
                <span>English</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
  import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

const { t, locale, setLocale } = useI18n()
const route = useRoute()

// 顶级菜单高亮：支持三级路径匹配
const isItemActive = (item) => {
  const match = (path) => {
    if (path === '/insights') {
      return route.path === path || route.path.startsWith('/insight/')
    }
    return route.path === path || route.path.startsWith(path + '/')
  }
  if (item.children && item.children.length > 0) {
    return item.children.some(sub =>
      match(sub.path) || (sub.children || []).some(third => match(third.path))
    )
  }
  return match(item.path)
}

  const isMobileMenuOpen = ref(false)
  const isMobileLangOpen = ref(false)

  const langContainerRef = ref(null)

  const handleClickOutside = (event) => {
    if (
      isMobileLangOpen.value && 
      langContainerRef.value && 
      !langContainerRef.value.contains(event.target)
    ) {
      isMobileLangOpen.value = false
    }
  }

  onMounted(() => {
    if (import.meta.client) {
      document.addEventListener('click', handleClickOutside)
    }
  })

  onUnmounted(() => {
    if (import.meta.client) {
      document.removeEventListener('click', handleClickOutside)
      document.body.style.overflow = ''
    }
  })

  watch(isMobileMenuOpen, (isOpen) => {
    if (import.meta.client) {
      if (isOpen) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }
  })

  const openSubMenuIndices = ref([])

  const toggleSubMenu = (index) => {
    const position = openSubMenuIndices.value.indexOf(index)
    if (position > -1) {
      openSubMenuIndices.value.splice(position, 1)
    } else {
      openSubMenuIndices.value.push(index)
    }
  }

  const currentLocaleName = computed(() => {
    return locale.value === 'zh' ? '中文' : 'EN'
  })

  const goGlobalSite = () => {
    if (!import.meta.client) return
    isMobileLangOpen.value = false
    isMobileMenuOpen.value = false
    window.location.href = 'https://www.adsmarchglobal.com/'
  }

  const navList = computed(() => [
    {
      title: t('nav.services'),
      children: [
        { title: t('nav.sub.app'), path: '/services/app' },
        {
          title: t('nav.sub.ecommerce'),
          path: '/services/ecommerce',
          children: [
            { title: 'Shopify Plus', path: '/dtc/shopify-development' }
          ]
        },
        { title: t('nav.sub.design'), path: '/services/design' },
        { title: t('nav.sub.kol'), path: '/services/kol' },
        { title: t('nav.sub.training'), path: '/services/training' },
        { title: t('nav.sub.marketing'), path: '/services/marketing' },
        { title: t('nav.sub.seo'), path: '/services/seo' }
      ]
    },
    { title: t('nav.insights'), path: '/insights' },
    { title: t('nav.about'), path: '/about' },
    { title: t('nav.awards'), path: '/awards' },
    {
      title: t('nav.careers'),
      children: [
        { title: t('nav.sub.careersHome'), path: '/careers' },
        { title: t('nav.sub.jobs'), path: '/jobs' }
      ]
    }
  ])
</script>
