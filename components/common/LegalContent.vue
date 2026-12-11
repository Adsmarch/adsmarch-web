<template>
  <div class="w-full px-[15px] md:px-[48px] lg:px-[64px] xl:px-[80px] 2xl:px-[96px] 3xl:px-[120px] py-[56px] md:py-[120px] text-[#131416] bg-white max-w-site mx-auto">
    <button type="button" @click="goBack"
      class="inline-block text-[#7D86A1] text-[16px] md:text-[18px] lg:text-[20px] font-[600] leading-[1] text-left">
      <div class="flex gap-[8px] items-center">
        <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.00792897 6.0069L3.45614 12L6 12L2.54781 6L6 -2.62268e-07L3.45614 -1.51073e-07L0.00792897 5.9931L0 5.9931L0.00395105 6L0 6.0069L0.00792897 6.0069Z" fill="#7D86A1" />
        </svg>
        {{ backText }}
      </div>
    </button>

    <div v-if="loading" class="py-[48px] md:py-[64px] animate-pulse">
      <div class="h-[48px] md:h-[72px] bg-[#E5E9F0] rounded-[6px] w-[60%] mb-[48px] md:mb-[64px]"></div>
      <div class="space-y-[16px]">
        <div class="h-[20px] bg-[#E5E9F0] rounded-[4px] w-full"></div>
        <div class="h-[20px] bg-[#E5E9F0] rounded-[4px] w-[95%]"></div>
        <div class="h-[20px] bg-[#E5E9F0] rounded-[4px] w-[85%]"></div>
        <div class="h-[20px] bg-[#E5E9F0] rounded-[4px] w-[92%] mt-[32px]"></div>
        <div class="h-[20px] bg-[#E5E9F0] rounded-[4px] w-[78%]"></div>
      </div>
    </div>

    <template v-else-if="content">
      <h1 v-if="title"
        class="text-[40px] sm:text-[48px] md:text-[60px] xl:text-[72px] font-semibold leading-[1.2] mt-[48px] md:mt-[64px] mb-[48px] md:mb-[64px]">
        {{ title }}
      </h1>

      <div class="rich-text text-[16px] md:text-[20px] lg:text-[24px] leading-[1.6] text-[#131416]"
        v-html="content" />
    </template>

    <div v-else class="py-[96px] md:py-[120px] text-center text-[#7D86A1] text-[16px] md:text-[20px]">
      {{ emptyText }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  },
  emptyText: {
    type: String,
    default: 'Content not found.'
  }
})

const router = useRouter()
const { locale } = useI18n()
const backText = computed(() => locale.value === 'en' ? 'Back' : '返回')

function goBack() {
  if (typeof window !== 'undefined' && window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}
</script>

<style scoped>
.rich-text :deep(ul) {
  list-style: none;
  padding-left: 0;
  margin: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rich-text :deep(li) {
  position: relative;
  padding-left: 24px;
}

.rich-text :deep(li::before) {
  content: '';
  position: absolute;
  left: 0;
  top: 0.65em;
  width: 8px;
  height: 8px;
  background-color: #0043FF;
  border-radius: 2px;
}

.rich-text :deep(p) {
  margin-bottom: 32px;
}

.rich-text :deep(div) {
  max-width: none !important;
  padding: 0 !important;
}

.rich-text :deep(h1),
.rich-text :deep(h2),
.rich-text :deep(h3),
.rich-text :deep(h4) {
  color: #131416;
  font-weight: 600;
  line-height: 1.3;
  margin-top: 40px;
  margin-bottom: 16px;
}

.rich-text :deep(h1) {
  font-size: 32px;
}

.rich-text :deep(h2) {
  font-size: 28px;
}

.rich-text :deep(h3) {
  font-size: 24px;
}

.rich-text :deep(h4) {
  font-size: 20px;
}

.rich-text :deep(strong) {
  color: #131416;
  font-weight: 600;
}

.rich-text :deep(a) {
  color: #0043FF;
  text-decoration: underline;
}

.rich-text :deep(img) {
  width: 100%;
  border-radius: 8px;
  margin: 32px 0;
  border: 1px solid #D9DDE8;
}

@media (max-width: 767px) {
  .rich-text :deep(h1) {
    font-size: 24px;
  }

  .rich-text :deep(h2) {
    font-size: 22px;
  }

  .rich-text :deep(h3) {
    font-size: 20px;
  }

  .rich-text :deep(h4) {
    font-size: 18px;
  }

  .rich-text :deep(p) {
    margin-bottom: 20px;
  }
}
</style>
