<template>
  <section class="relative w-full h-[70vh] md:h-[50vh] lg:h-[60vh] xl:h-[70vh] 2xl:h-[calc(100vh-96px)] max-h-[1080px] overflow-hidden bg-black text-white flex items-center">
    <div class="absolute inset-0 z-0">
      <video
        autoplay
        loop
        muted
        playsinline
        class="md:hidden w-full h-full object-cover"
      >
        <source src="@/assets/image/home-bg-m.mp4" type="video/mp4" />
      </video>
      
      <video
        autoplay
        loop
        muted
        playsinline
        class="hidden md:block w-full h-full object-cover"
      >
        <source src="@/assets/image/home-bg-pc.mp4" type="video/mp4" />
      </video>
      <div class="absolute inset-0 bg-black/40"></div>
    </div>

    <div class="relative z-10 max-w-site w-full mx-auto h-full flex flex-col justify-between px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px]">
      <div
      v-motion
      :initial="{ opacity: 0, y: 50 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }" 
      class="mt-[56px] md:mt-[120px] max-w-[980px] opacity-0">
        <h1 class="text-[40px] md:text-[38.4px] lg:text-[51.2px] xl:text-[64px] 2xl:text-[76.8px] 3xl:text-[96px] font-semibold leading-[1.2]">
          {{ $t('homeBanner.title') }}
        </h1>
      </div>

      <div class="flex items-center md:flex-row md:items-end justify-between gap-8 mb-[56px] md:mb-[120px]">
        <div 
          v-motion
            :initial="{ opacity: 0, scale: 0.8 }"
            :enter="{ opacity: 1, scale: 1, transition: { duration: 800, delay: 200, ease: 'easeOut' } }"
            class="shrink-0 opacity-0"
          > 
          <div class="relative w-[80px] h-[80px] lg:w-[106px] lg:h-[106px] xl:w-[133px] xl:h-[133px] 2xl:w-[160px] 2xl:h-[160px] 3xl:w-[200px] 3xl:h-[200px] flex items-center justify-center">
            <svg 
              class="w-full h-full animate-[spin_12s_linear_infinite]" 
              viewBox="0 0 200 200"
            >
              <defs>
                <path
                  id="textCircle"
                  d="M 100, 100 m -65, 0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0"
                />
              </defs>
              <text fill="#FFFFFF" class="text-[23px] font-normal tracking-[0.05em]">
                <textPath href="#textCircle" startOffset="0%">
                  AdsMarch&#160;&#160;&#160;&#160;AdsMarch&#160;&#160;&#160;&#160;AdsMarch&#160;&#160;&#160;&#160;
                </textPath>
              </text>
            </svg>
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <img src="/logo-icon.svg" alt="Logo Icon" class="w-8 h-8 md:w-6 md:h-6 lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 3xl:w-16 3xl:h-16 object-contain" />
            </div>
          </div>
        </div>

        <div class="max-w-[520px] space-y-6 md:space-y-8">
          <p
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }" 
          class="text-[20px] md:text-[12.8px] lg:text-[17px] xl:text-[21px] 2xl:text-[25.6px] 3xl:text-[32px] text-white leading-[1.4] font-normal opacity-0">
            {{ $t('homeBanner.subtitle') }}
          </p> 

          <div
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 500, ease: 'easeOut' } }" 
          class="opacity-0">
            <NuxtLinkLocale
              to="/contact"
              class="inline-flex items-center justify-center gap-2 md:gap-1 xl:gap-2 px-4 py-2.5 3xl:px-8 3xl:py-4 bg-[#0043FF] text-white text-[14px] md:text-[8px] lg:text-[10.6px] xl:text-[13.3px] 2xl:text-[16px] 3xl:text-[20px] font-semibold rounded hover:bg-[#103C93] transition-colors duration-200 w-[144px] md:w-[96px] lg:w-[128px] xl:w-[160px] 2xl:w-[192px] 3xl:w-[240px] h-[40px] md:h-[25.6px] lg:h-[34.13px] xl:h-[42.67px] 2xl:h-[51.2px] 3xl:h-[64px]"
            >
              <span>{{ $t('homeBanner.btn') }}</span>
              <svg width="6" height="12" viewBox="0 0 6 12" fill="none" class="w-1.5 h-2.5 md:w-1 md:h-1.5 xl:w-[4.8px] xl:h-[9.6px] 2xl:w-[6px] 2xl:h-[12px] ml-1">
                <path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"/>
              </svg>
            </NuxtLinkLocale>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>