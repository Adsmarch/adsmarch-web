<template>
  <div>
    <Header />
    <NuxtPage />
    <Footer />
    <FloatingWidget />
  </div>
</template>

<script setup>
const route = useRoute()
const requestUrl = useRequestURL()

const canonicalUrl = computed(() => {
  const path = route.path.replace(/\/+$/, '') || '/'
  return `${requestUrl.origin}${path}`
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }]
})

const ogImageUrl = `${requestUrl.origin}/adsmarch.png`

useSeoMeta({
  ogType: 'website',
  ogImage: ogImageUrl,
  ogSiteName: 'AdsMarch',
  twitterCard: 'summary_large_image',
  twitterImage: ogImageUrl
})
</script>