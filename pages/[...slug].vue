<script setup>
throw createError({ statusCode: 404, statusMessage: '页面不存在', fatal: true })
</script>

<template>
  <div class="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-white">
    <h1 class="text-4xl font-bold">404</h1>
    <p class="text-white/70">页面不存在或已迁移</p>
    <NuxtLinkLocale to="/" class="text-[#0043FF]">返回首页</NuxtLinkLocale>
  </div>
</template>
