import PocketBase from 'pocketbase'

export default defineNuxtPlugin((nuxtApp) => {
  const pb = new PocketBase('https://admins.adsmarch.cn')
  
  return {
    provide: {
      pb
    }
  }
})
