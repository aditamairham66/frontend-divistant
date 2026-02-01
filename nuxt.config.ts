// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: {
    enabled: process.env.NUXT_PUBLIC_APP_DEBUG || true,
  },
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt"],
  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: process.env.NUXT_PUBLIC_APP_NAME || "Primainfra App",
    },
  },
  
  nitro: {
    output: {
      publicDir: "./dist",
    },
  },

  runtimeConfig: {
    public: {
      apiBase:
        process.env.NUXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api",
    },
  },

  vite: {
    build: {
      outDir: "dist",
    },
  },

  devServer: {
    host: "0.0.0.0",
    port: 3001,
  },
});
