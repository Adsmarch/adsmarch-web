<template>
  <div class="w-full px-[0.9375rem] md:px-[3rem] lg:px-[4rem] xl:px-[5rem] 2xl:px-[6rem] 3xl:px-[7.5rem] py-[3.5rem] md:py-[7.5rem] text-[#131416] bg-white max-w-site mx-auto">
    <button type="button" @click="goBack"
      class="inline-block text-[#7D86A1] text-[1rem] md:text-[1.125rem] lg:text-[1.25rem] font-[600] leading-[1] text-left">
      <div class="flex gap-[0.5rem] items-center">
        <svg width="6" height="12" viewBox="0 0 6 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.00792897 6.0069L3.45614 12L6 12L2.54781 6L6 -2.62268e-07L3.45614 -1.51073e-07L0.00792897 5.9931L0 5.9931L0.00395105 6L0 6.0069L0.00792897 6.0069Z" fill="#7D86A1" />
        </svg>
        {{ backText }}
      </div>
    </button>

    <div v-if="loading" class="py-[3rem] md:py-[4rem] animate-pulse">
      <div class="h-[3rem] md:h-[4.5rem] bg-[#E5E9F0] rounded-[0.375rem] w-[60%] mb-[3rem] md:mb-[4rem]"></div>
      <div class="space-y-[1rem]">
        <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-full"></div>
        <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[95%]"></div>
        <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[85%]"></div>
        <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[92%] mt-[2rem]"></div>
        <div class="h-[1.25rem] bg-[#E5E9F0] rounded-[0.25rem] w-[78%]"></div>
      </div>
    </div>

    <template v-else-if="content">
      <h1 v-if="title"
        class="text-[2.5rem] sm:text-[3rem] md:text-[3.75rem] xl:text-[4.5rem] font-semibold leading-[1.2] mt-[3rem] md:mt-[4rem] mb-[3rem] md:mb-[4rem]">
        {{ title }}
      </h1>

      <div class="rich-text text-[1rem] md:text-[1.25rem] lg:text-[1.5rem] leading-[1.6] text-[#131416]"
        v-html="content" />
    </template>

    <div v-else class="py-[6rem] md:py-[7.5rem] text-center text-[#7D86A1] text-[1rem] md:text-[1.25rem]">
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
  margin: 1rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.rich-text :deep(li) {
  position: relative;
  padding-left: 1.5rem;
}

.rich-text :deep(li::before) {
  content: '';
  position: absolute;
  left: 0;
  top: 0.65em;
  width: 0.5rem;
  height: 0.5rem;
  background-color: #0043FF;
  border-radius: 2px;
}

.rich-text :deep(p) {
  margin-bottom: 2rem;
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
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

.rich-text :deep(h1) {
  font-size: 2rem;
}

.rich-text :deep(h2) {
  font-size: 1.75rem;
}

.rich-text :deep(h3) {
  font-size: 1.5rem;
}

.rich-text :deep(h4) {
  font-size: 1.25rem;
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
  border-radius: 0.5rem;
  margin: 2rem 0;
  border: 1px solid #D9DDE8;
}

@media (max-width: 767px) {
  .rich-text :deep(h1) {
    font-size: 1.5rem;
  }

  .rich-text :deep(h2) {
    font-size: 1.375rem;
  }

  .rich-text :deep(h3) {
    font-size: 1.25rem;
  }

  .rich-text :deep(h4) {
    font-size: 1.125rem;
  }

  .rich-text :deep(p) {
    margin-bottom: 1.25rem;
  }
}
</style>
