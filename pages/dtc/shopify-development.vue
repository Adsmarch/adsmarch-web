<template>
  <div class="bg-black text-white">
    <!-- 模块 1：首屏，占满一屏，装饰文字代替背景图 -->
    <section class="relative flex items-center overflow-hidden bg-black min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-2.4rem)] lg:min-h-[calc(100svh-3.2rem)] xl:min-h-[calc(100svh-4rem)] 2xl:min-h-[calc(100svh-4.8rem)] 3xl:min-h-[calc(100svh-6rem)]">
      <!-- 装饰文字：桌面端右侧，左侧渐隐，不会压到文案 -->
      <div
        aria-hidden="true"
        class="hidden lg:flex pointer-events-none select-none absolute inset-y-0 right-0 items-center justify-end overflow-hidden [mask-image:linear-gradient(to_left,black_50%,transparent_100%)]"
      >
        <div class="text-right font-semibold leading-[1.3] tracking-[-0.045em] whitespace-nowrap py-[0.06em] pr-4 xl:pr-8">
          <span class="watermark-line block text-[10vw]">Shopify</span>
          <span class="watermark-line block text-[10vw]">Development</span>
        </div>
      </div>
      <!-- 移动端：底部低透明度水印，位于按钮下方，不压正文 -->
      <div
        aria-hidden="true"
        class="md:hidden pointer-events-none select-none absolute inset-x-0 bottom-0 overflow-hidden"
      >
        <div class="text-right font-semibold leading-[1.1] tracking-[-0.04em] whitespace-nowrap py-[0.06em] pr-[0.625rem]">
          <span class="watermark-line block text-[15vw]">Shopify</span>
          <span class="watermark-line block text-[15vw]">Development</span>
        </div>
      </div>

      <div class="relative w-full max-w-site mx-auto px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] py-[5rem] md:py-[8.125rem]">
        <div class="max-w-[39.375rem]">
          <h1 class="text-[2rem] md:text-[3rem] font-semibold leading-[1.2]">
            Shopify、Shopify Plus 开发
          </h1>
          <p class="mt-4 md:mt-5 text-[1rem] md:text-[1.125rem] leading-[160%] text-white/85">
            为企业提供稳定、安全、可扩展的电商技术解决方案，覆盖前端开发、功能定制、第三方系统集成、多市场架构及性能优化，满足品牌在全球化经营与复杂业务场景下的技术需求。
          </p>
          <a
            href="#contact"
            class="mt-6 md:mt-8 inline-flex items-center gap-2 h-[2.75rem] md:h-[3rem] px-6 md:px-9 rounded bg-[#0043FF] text-white text-[0.875rem] md:text-[1rem] font-semibold hover:bg-[#0036cc] transition-colors"
          >
            联系我们
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>

    <!-- 模块 2：标题 + 文案 + 展示图，占满一屏 -->
    <section class="relative flex flex-col justify-center overflow-hidden bg-black text-center min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-2.4rem)] lg:min-h-[calc(100svh-3.2rem)] xl:min-h-[calc(100svh-4rem)] 2xl:min-h-[calc(100svh-4.8rem)] 3xl:min-h-[calc(100svh-6rem)] py-[3.5rem] md:py-[3rem] lg:py-[4rem]">
      <div class="w-full max-w-site mx-auto px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem]">
        <h2 class="text-[1.75rem] md:text-[2.5rem] lg:text-[3rem] font-semibold leading-[1.2] max-w-[62.5rem] mx-auto">
          Shopify Plus 技术开发与全球化电商解决方案
        </h2>
        <p class="mt-4 md:mt-6 text-[0.875rem] md:text-[1rem] lg:text-[1.125rem] leading-[170%] text-[#7D86A1] max-w-[56.25rem] mx-auto">
          作为 Shopify 合作伙伴，AdsMarch 基于 Shopify Plus 为品牌提供专业的电商技术开发与系统实施服务，覆盖定制主题开发、前端功能开发、UI/UX 体验优化、多店铺架构及多市场本地化建设。我们结合品牌业务需求与海外市场特点，构建稳定、灵活且具备持续扩展能力的电商技术体系，帮助企业提升全球站点运营效率与用户转化体验。
        </p>

        <!-- 展示图：PC 距文字 64px，手机 32px -->
        <div class="relative mt-[2rem] md:mt-[4rem]">
          <div
            aria-hidden="true"
            class="pointer-events-none absolute left-1/2 top-1/2 h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0043FF]/15 blur-[7.5rem]"
          ></div>
          <img
            src="https://cdn.shopify.com/s/files/1/0827/4552/4457/files/20261222-143840.png?v=1797921523"
            alt="Shopify Plus 技术开发与全球化电商解决方案"
            class="relative hidden md:block mx-auto max-w-full w-auto h-auto max-h-[48svh] object-contain rounded-[0.5rem] shadow-[0_30px_120px_-40px_rgba(0,67,255,0.45)]"
            loading="lazy"
            decoding="async"
          />
          <img
            src="https://cdn.shopify.com/s/files/1/0827/4552/4457/files/20261222-144436.png?v=1797921773"
            alt="Shopify Plus 技术开发与全球化电商解决方案"
            class="relative md:hidden mx-auto max-w-full w-auto h-auto max-h-[44svh] object-contain rounded-[0.375rem]"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>

    <!-- 模块 3：01/02 左右滑动轮播 -->
    <section class="max-w-site mx-auto px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] pt-[1.5rem] md:pt-[3rem]">
      <div
        class="overflow-hidden"
        @touchstart="onTouchStart"
        @touchend="onTouchEnd"
        @mouseenter="stopIntroAuto"
        @mouseleave="startIntroAuto"
      >
        <div
          class="flex transition-transform duration-500 ease-out"
          :style="{ transform: `translateX(-${introIndex * 100}%)` }"
        >
          <article
            v-for="(slide, index) in intros"
            :key="slide.title"
            class="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-center"
          >
            <div class="space-y-4 md:space-y-6">
              <span class="block text-[0.875rem] md:text-[1rem] text-[#7D86A1] font-semibold tracking-wider hidden">
                {{ String(index + 1).padStart(2, '0') }}/{{ String(intros.length).padStart(2, '0') }}
              </span>
              <h3 class="text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] xl:text-[2.25rem] font-semibold leading-[130%]">
                {{ slide.title }}
              </h3>
              <p
                v-for="(text, i) in slide.paragraphs"
                :key="i"
                class="text-[1rem] md:text-[0.875rem] lg:text-[1rem] xl:text-[1.125rem] leading-[170%] text-[#7D86A1]"
              >
                {{ text }}
              </p>
            </div>
            <div class="w-full overflow-hidden rounded-[0.25rem] bg-[#131416]">
              <img
                :src="slide.image"
                :alt="slide.title"
                class="w-full h-full aspect-[3/2] object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>
        </div>
      </div>

      <!-- 轮播控制 -->
      <div class="flex items-center justify-between mt-8 md:mt-10">
        <div class="flex items-center gap-2 text-[0.875rem] md:text-[1rem] font-semibold">
          <template v-for="(slide, index) in intros" :key="slide.title">
            <button
              type="button"
              @click="introIndex = index"
              class="transition-colors duration-200"
              :class="introIndex === index ? 'text-white' : 'text-[#454C5F] hover:text-[#7D86A1]'"
            >
              {{ String(index + 1).padStart(2, '0') }}
            </button>
            <span v-if="index < intros.length - 1" class="text-[#454C5F]">/</span>
          </template>
        </div>
        <div class="flex items-center gap-3">
          <button
            type="button"
            @click="prevIntro"
            aria-label="上一张"
            class="w-[2.5rem] h-[2.5rem] md:w-[3rem] md:h-[3rem] flex items-center justify-center rounded-full border border-[#2A2F3D] text-white hover:border-[#0043FF] hover:text-[#0043FF] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 4l-4 4 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            @click="nextIntro"
            aria-label="下一张"
            class="w-[2.5rem] h-[2.5rem] md:w-[3rem] md:h-[3rem] flex items-center justify-center rounded-full border border-[#2A2F3D] text-white hover:border-[#0043FF] hover:text-[#0043FF] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>

    <!-- 模块 4：我们的服务，自动左右轮播，一次展示 4 个 -->
    <section class="max-w-site mx-auto px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] pt-[3.5rem] md:pt-[5rem] lg:pt-[6rem] xl:pt-[7.5rem]">
      <div class="flex items-end justify-between gap-6 mb-8 md:mb-[3rem]">
        <h2 class="text-[2.5rem] md:text-[2.4rem] lg:text-[3.2rem] xl:text-[4rem] 2xl:text-[4.8rem] 3xl:text-[6rem] font-semibold leading-[1.2]">
          我们的服务
        </h2>
        <div class="flex items-center gap-3 shrink-0 pb-2">
          <button
            type="button"
            class="svc-prev w-[2.5rem] h-[2.5rem] md:w-[3rem] md:h-[3rem] flex items-center justify-center rounded-full border border-[#2A2F3D] text-white hover:border-[#0043FF] hover:text-[#0043FF] transition-colors cursor-pointer"
            aria-label="上一张"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 4l-4 4 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            class="svc-next w-[2.5rem] h-[2.5rem] md:w-[3rem] md:h-[3rem] flex items-center justify-center rounded-full border border-[#2A2F3D] text-white hover:border-[#0043FF] hover:text-[#0043FF] transition-colors cursor-pointer"
            aria-label="下一张"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <Swiper
        :modules="[SwiperNavigation, SwiperAutoplay]"
        :slides-per-view="1"
        :space-between="$rs(16)"
        :loop="true"
        :speed="600"
        :autoplay="{ delay: 3500, disableOnInteraction: false }"
        :navigation="{ prevEl: '.svc-prev', nextEl: '.svc-next' }"
        :breakpoints="{
          768: { slidesPerView: 2, spaceBetween: $rs(24) },
          960: { slidesPerView: 4, spaceBetween: $rs(24) }
        }"
      >
        <SwiperSlide
          v-for="(item, index) in services"
          :key="item.title"
          class="h-auto"
        >
          <div class="group h-full border border-[#2A2F3D] bg-black p-6 md:p-8 hover:border-[#0043FF] transition-colors">
            <div class="flex items-center justify-between mb-6 md:mb-8">
              <span class="text-[0.875rem] text-[#7D86A1] font-semibold tracking-wider">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="w-2 h-2 rounded-full bg-[#2A2F3D] group-hover:bg-[#0043FF] transition-colors"></span>
            </div>
            <h3 class="text-[1.25rem] md:text-[1.25rem] xl:text-[1.375rem] font-semibold leading-[130%] mb-3 md:mb-4">
              {{ item.title }}
            </h3>
            <p class="text-[0.9375rem] md:text-[0.875rem] leading-[170%] text-[#7D86A1] group-hover:text-white/80 transition-colors">
              {{ item.desc }}
            </p>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>

    <!-- 模块 5：为什么选择 AdsMarch -->
    <section class="max-w-site mx-auto px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] pt-[3.5rem] md:pt-[5rem] lg:pt-[6rem] xl:pt-[7.5rem]">
      <h2 class="text-[2rem] md:text-[2.4rem] lg:text-[2.75rem] xl:text-[3.5rem] 2xl:text-[4rem] font-semibold leading-[1.2] mb-8 md:mb-12 lg:mb-16">
        为什么选择 AdsMarch 作为 Shopify Plus 实施伙伴？
      </h2>

      <div class="space-y-10 md:space-y-14">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-center">
          <div class="space-y-5 md:space-y-6">
            <p class="text-[1rem] md:text-[0.875rem] lg:text-[1rem] xl:text-[1.125rem] leading-[170%] text-[#7D86A1]">
              作为 Shopify 合作伙伴，AdsMarch 不仅提供网站搭建服务，更从业务架构、技术实施、系统集成到持续迭代，为企业提供完整的 Shopify Plus 技术解决方案。
            </p>
            <p class="text-[1rem] md:text-[0.875rem] lg:text-[1rem] xl:text-[1.125rem] leading-[170%] text-[#7D86A1]">
              我们结合企业现有业务流程、技术系统及全球化发展需求，基于 Shopify Plus 构建稳定、灵活且具备持续扩展能力的电商基础设施，帮助品牌支持 DTC、B2B、多市场及复杂业务场景，并降低后续系统维护与扩展成本。
            </p>
          </div>
          <div class="w-full overflow-hidden rounded-[0.25rem] bg-[#131416]">
            <img
              src="https://cdn.shopify.com/s/files/1/0827/4552/4457/files/Rectangle_5_1.png?v=1788859847"
              alt="AdsMarch Shopify Plus 实施团队"
              class="w-full h-full aspect-[16/9] object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-center">
          <div class="w-full overflow-hidden rounded-[0.25rem] bg-[#131416] order-2 md:order-1">
            <img
              src="https://cdn.shopify.com/s/files/1/0827/4552/4457/files/Rectangle_4_1.png?v=1788859847"
              alt="Shopify Plus 平台能力"
              class="w-full h-full aspect-[16/9] object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="space-y-5 md:space-y-6 order-1 md:order-2">
            <div>
              <p class="text-[1rem] md:text-[1.125rem] font-semibold mb-4">Shopify Plus 可为企业提供包括：</p>
              <ul class="space-y-3">
                <li
                  v-for="point in advantages"
                  :key="point"
                  class="flex items-start gap-3 text-[1rem] md:text-[1.0625rem] leading-[160%] text-[#7D86A1]"
                >
                  <span class="w-[0.375rem] h-[0.375rem] mt-[0.5625rem] shrink-0 bg-[#0043FF]"></span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
            <p class="text-[1rem] md:text-[0.875rem] lg:text-[1rem] xl:text-[1.125rem] leading-[170%] text-[#7D86A1]">
              AdsMarch 在 Shopify Plus 平台能力之上进一步提供技术架构规划、定制开发、系统集成、数据迁移及长期技术支持，帮助企业将平台能力真正转化为可持续扩展的全球电商体系。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 表单：复用现有 AppContactUs，slug 用 ecommerce，提交到 e_commerce_contact -->
    <div id="contact" class="pt-[3.5rem] md:pt-[5rem] lg:pt-[6rem]">
      <AppContactUs slug="ecommerce" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation as SwiperNavigation, Autoplay as SwiperAutoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import AppContactUs from '~/components/services/AppContactUs.vue'

// 模块 3：01/02 轮播
const introIndex = ref(0)
const intros = [
  {
    title: '基于 Shopify / Shopify Plus 构建全球化电商技术体系',
    image: 'https://cdn.shopify.com/s/files/1/0827/4552/4457/files/Rectangle_3_2.png?v=1788859848',
    paragraphs: [
      '面向希望快速进入海外市场并持续扩展全球业务的企业，Shopify 与 Shopify Plus 提供了成熟、稳定且具备高扩展性的电商技术基础设施，支持多语言、多币种、多市场配置及国际化交易能力，帮助品牌高效搭建面向不同国家和地区的线上业务体系。',
      '基于 Shopify / Shopify Plus，AdsMarch 为企业提供从技术架构规划、UI/UX 设计、主题及前端开发、定制功能开发，到第三方系统集成、多市场配置及本地化适配的一体化技术服务。'
    ]
  },
  {
    title: '高效交付与更优的整体拥有成本（TCO）',
    image: 'https://cdn.shopify.com/s/files/1/0827/4552/4457/files/Rectangle_3_3.png?v=1788859848',
    paragraphs: [
      '基于成熟的 SaaS 电商架构，Shopify 与 Shopify Plus 能够显著缩短企业从系统规划、开发实施到正式上线的周期，帮助品牌更高效地启动和扩展电商业务。',
      '相比传统自建电商系统，Shopify 的云端基础设施减少了企业在服务器、系统维护、安全升级及基础运维方面的投入。从实施效率、基础设施、持续运维到系统扩展，帮助企业降低整体拥有成本（TCO）。'
    ]
  }
]

const prevIntro = () => {
  introIndex.value = (introIndex.value - 1 + intros.length) % intros.length
}
const nextIntro = () => {
  introIndex.value = (introIndex.value + 1) % intros.length
}

// 移动端左右滑动
let touchStartX = 0
const onTouchStart = (e) => {
  touchStartX = e.changedTouches[0].clientX
}
const onTouchEnd = (e) => {
  const delta = e.changedTouches[0].clientX - touchStartX
  if (Math.abs(delta) > 50) {
    delta > 0 ? prevIntro() : nextIntro()
  }
}

// 01/02 自动轮播，鼠标悬停时暂停
let introTimer = null
const startIntroAuto = () => {
  stopIntroAuto()
  introTimer = setInterval(nextIntro, 5000)
}
const stopIntroAuto = () => {
  if (introTimer) {
    clearInterval(introTimer)
    introTimer = null
  }
}
onMounted(startIntroAuto)
onBeforeUnmount(stopIntroAuto)

// 模块 4：服务卡片
const services = [
  {
    title: 'Shopify 全球化电商咨询',
    desc: '结合企业业务模式、目标市场及现有技术体系，提供 Shopify / Shopify Plus 全球化电商咨询服务，协助梳理多市场业务架构、本地化运营要求及技术实施路径。围绕语言、货币、支付、税务、物流、合规及用户体验等关键环节，制定适配不同国家和地区的电商解决方案，并推动策略落地至具体的网站架构与系统配置中。'
  },
  {
    title: 'Shopify 数字化架构与策略',
    desc: '围绕品牌业务目标、用户需求及技术场景，从信息架构、用户角色、核心价值主张、业务流程及关键指标等维度进行系统规划。通过用户旅程、页面结构、功能模块及转化路径设计，构建清晰、可扩展的 Shopify 电商架构，为后续 UI/UX 设计、主题开发及系统集成提供完整的实施基础。'
  },
  {
    title: 'Shopify UI/UX 与 Theme 设计',
    desc: '基于品牌视觉体系与用户体验原则，为 Shopify 商店提供定制化 UI/UX 及 Theme 设计服务。通过响应式设计、交互体验、视觉动效及组件化设计体系，打造兼顾品牌表达、易用性与转化效率的电商体验，并以高保真原型及设计规范交付，确保方案在正式开发前完成充分验证。'
  },
  {
    title: 'Shopify 定制开发与技术实施',
    desc: '基于 Shopify / Shopify Plus 技术体系，提供前端、主题、功能及后台配置的一体化开发服务。覆盖 Theme 定制、Liquid 开发、前端交互、产品与库存配置、多市场设置、支付与物流配置等，并可结合具体业务需求进行功能扩展，构建稳定、易用且具备持续迭代能力的 Shopify 商店。'
  },
  {
    title: 'Shopify 系统集成与平台迁移',
    desc: '提供 Shopify 与企业现有技术系统之间的集成与迁移服务，支持 ERP、CRM、OMS、WMS、PIM、支付系统及其他第三方平台的 API 对接与数据同步。针对平台迁移项目，完成商品、客户、订单、内容及相关业务数据的迁移与校验，并通过技术评估、迁移方案、测试及上线切换，降低迁移风险与业务中断时间。'
  },
  {
    title: 'Shopify 技术审计与性能优化',
    desc: '通过对 Shopify 商店的技术架构、主题代码、页面性能、站点结构、SEO、用户体验及转化路径进行系统审计，识别影响网站稳定性、加载效率及业务表现的关键问题。结合数据分析与技术诊断，提供针对性的优化方案，并持续改善页面速度、代码质量、交互体验及站点配置。'
  },
  {
    title: 'Shopify 增长与数字营销技术',
    desc: '网站上线后，进一步围绕流量获取、用户转化与生命周期运营提供数字增长支持。服务覆盖 SEO、SEM、EDM、CRM、数据追踪及营销自动化等，通过营销技术工具与 Shopify 数据体系的整合，构建从流量获取、用户沉淀到复购增长的完整链路。'
  },
  {
    title: 'Shopify 持续运维与技术支持',
    desc: '针对已上线的 Shopify 商店，提供持续性的技术运维、性能监控与迭代支持。服务涵盖主题维护、功能优化、代码更新、异常排查、第三方应用管理、性能监控及新功能开发等，并可进一步支持定制功能、App 扩展及系统升级，保障电商系统长期稳定运行。'
  }
]

const advantages = [
  '高度可扩展的定制能力',
  '全球化多市场架构',
  '企业级 B2B 商务能力',
  '开放的系统集成能力',
  '面向高增长业务的稳定架构'
]

useSeoMeta({
  title: 'Shopify、Shopify Plus 开发 | AdsMarch',
  description: 'Shopify 合作伙伴 AdsMarch 提供 Shopify / Shopify Plus 定制主题与前端开发、功能定制、第三方系统集成、多市场架构、平台迁移及性能优化服务。',
  ogTitle: 'Shopify、Shopify Plus 开发 | AdsMarch',
  ogDescription: 'Shopify 合作伙伴 AdsMarch 提供 Shopify / Shopify Plus 定制主题与前端开发、功能定制、第三方系统集成、多市场架构、平台迁移及性能优化服务。'
})

// 服务结构化数据（Shopify 开发）
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const siteUrl = String(runtimeConfig.public.siteUrl || 'https://adsmarch.com').replace(/\/+$/, '')
useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Shopify、Shopify Plus 开发',
        description: 'Shopify / Shopify Plus 定制主题与前端开发、功能定制、第三方系统集成、多市场架构、平台迁移及性能优化服务。',
        serviceType: 'Shopify Development',
        provider: {
          '@type': 'Organization',
          name: '麦炽科技',
          alternateName: 'AdsMarch',
          url: `${siteUrl}/`
        },
        areaServed: { '@type': 'Place', name: 'Worldwide' },
        url: `${siteUrl}${route.path.replace(/\/+$/, '')}`
      })
    }
  ]
}))

</script>

<style scoped>
/* 首屏装饰文字：常亮底 + 流光扫过 */
.watermark-line {
  background-image: linear-gradient(
    100deg,
    rgba(255, 255, 255, 0.26) 0%,
    rgba(255, 255, 255, 0.26) 32%,
    rgba(180, 205, 255, 0.55) 45%,
    rgba(255, 255, 255, 0.95) 50%,
    rgba(180, 205, 255, 0.55) 55%,
    rgba(255, 255, 255, 0.26) 68%,
    rgba(255, 255, 255, 0.26) 100%
  );
  background-size: 260% 100%;
  background-position: 130% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 3rem rgba(0, 67, 255, 0.28));
  animation: watermark-shine 7s ease-in-out infinite;
}

@keyframes watermark-shine {
  0% {
    background-position: 130% 0;
  }
  55% {
    background-position: -40% 0;
  }
  100% {
    background-position: -40% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .watermark-line {
    animation: none;
    background-position: 50% 0;
  }
}
</style>
