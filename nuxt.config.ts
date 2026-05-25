import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  devServer: {
    host: "localhost",
    port: 3000,
  },
  modules: ["@nuxt/icon", "@vueuse/nuxt", "@nuxtjs/color-mode", '@nuxt/eslint'],
  css: ["~/assets/css/main.css"],
  colorMode: {
    preference: "light",
    fallback: "light",
    classSuffix: "",
    dataValue: "theme",
  },
  icon: {
    mode: "svg",
    customCollections: [
      {
        prefix: "local-i",
        dir: "./app/assets/icons",
      },
    ],
  },
  typescript: {
    strict: true,
    typeCheck: true,
    shim: false,
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit", "dayjs"],
    },
  },
});
