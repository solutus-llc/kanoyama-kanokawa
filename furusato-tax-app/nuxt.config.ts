// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    baseURL: '/furusato-tax-app/',
    buildAssetsDir: 'assets'
  },
  pages: true
})
