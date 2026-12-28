<template>
  <section class="relative w-full h-[70vh] md:h-[50vh] lg:h-[60vh] xl:h-[70vh] 2xl:h-[calc(100vh-6rem)] max-h-[67.5rem] overflow-hidden bg-black text-white flex items-center">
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

    <div class="relative z-10 max-w-site w-full mx-auto h-full flex flex-col justify-between px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem]">
      <div
      v-motion
      :initial="{ opacity: 0, y: 50 }"
      :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }" 
      class="mt-[3.5rem] md:mt-[7.5rem] max-w-[61.25rem] opacity-0">
        <h1 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
          {{ $t('homeBanner.title') }}
        </h1>
      </div>

      <div class="flex items-center md:flex-row md:items-end justify-between gap-8 mb-[3.5rem] md:mb-[7.5rem]">
        <div 
          v-motion
            :initial="{ opacity: 0, scale: 0.8 }"
            :enter="{ opacity: 1, scale: 1, transition: { duration: 800, delay: 200, ease: 'easeOut' } }"
            class="shrink-0 opacity-0"
          > 
          <div class="relative w-[5rem] h-[5rem] lg:w-[6.625rem] lg:h-[6.625rem] xl:w-[8.3125rem] xl:h-[8.3125rem] 2xl:w-[10rem] 2xl:h-[10rem] 3xl:w-[12.5rem] 3xl:h-[12.5rem] flex items-center justify-center">
            <svg
              class="w-full h-full animate-[spin_12s_linear_infinite]"
              viewBox="0 0 200 200"
            >
              <defs>
                <path
                  id="homeTextCircle"
                  d="M 100, 100 m -65, 0 a 65,65 0 1,1 130,0 a 65,65 0 1,1 -130,0"
                />
              </defs>
              <g fill="#FFFFFF" font-size="23" font-weight="400" letter-spacing="0.05em">
                <text><textPath href="#homeTextCircle" startOffset="0%">AdsMarch</textPath></text>
                <text><textPath href="#homeTextCircle" startOffset="33.333%">AdsMarch</textPath></text>
                <text><textPath href="#homeTextCircle" startOffset="66.666%">AdsMarch</textPath></text>
              </g>
            </svg>
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
              <img src="/logo-icon.svg" alt="Logo Icon" class="w-8 h-8 md:w-6 md:h-6 lg:w-8 lg:h-8 2xl:w-12 2xl:h-12 3xl:w-16 3xl:h-16 object-contain" />
            </div>
          </div>
        </div>

        <div class="max-w-[32.5rem] space-y-6 md:space-y-8">
          <p
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 300, ease: 'easeOut' } }" 
          class="text-[1.25rem] md:text-[0.8rem] lg:text-[1.0625rem] xl:text-[1.3125rem] 2xl:text-[1.6rem] 3xl:text-[2rem] text-white leading-[1.4] font-normal opacity-0">
            {{ $t('homeBanner.subtitle') }}
          </p> 

          <div
          v-motion
          :initial="{ opacity: 0, y: 50 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 500, ease: 'easeOut' } }" 
          class="opacity-0">
            <NuxtLinkLocale
              to="/contact"
              class="inline-flex items-center justify-center gap-2 md:gap-1 xl:gap-2 px-4 py-2.5 3xl:px-8 3xl:py-4 bg-[#0043FF] text-white text-[0.875rem] md:text-[0.5rem] lg:text-[0.6625rem] xl:text-[0.8313rem] 2xl:text-[1rem] 3xl:text-[1.25rem] font-semibold rounded hover:bg-[#103C93] transition-colors duration-200 w-[9rem] md:w-[6rem] lg:w-[8rem] xl:w-[10rem] 2xl:w-[12rem] 3xl:w-[15rem] h-[2.5rem] md:h-[1.6rem] lg:h-[2.1331rem] xl:h-[2.6669rem] 2xl:h-[3.2rem] 3xl:h-[4rem]"
            >
              <span>{{ $t('homeBanner.btn') }}</span>
              <svg width="6" height="12" viewBox="0 0 6 12" fill="none" class="w-1.5 h-2.5 md:w-1 md:h-1.5 xl:w-[0.3rem] xl:h-[0.6rem] 2xl:w-[0.375rem] 2xl:h-[0.75rem] ml-1">
                <path d="M5.99207 6.0069L2.54386 12L0 12L3.45219 6L0 -2.62268e-07L2.54386 -1.51073e-07L5.99207 5.9931L6 5.9931L5.99605 6L6 6.0069L5.99207 6.0069Z" fill="white"/>
              </svg>
            </NuxtLinkLocale>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>