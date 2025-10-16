// vite.config.js
const { defineConfig } = require('vite')

// Dynamically import the ESM Vue plugin
module.exports = defineConfig(async () => {
  const vue = (await import('@vitejs/plugin-vue')).default

  return {
    plugins: [vue()],
    server: {
      port: 5173, // you can change this port if needed
      open: true, // automatically opens browser
    },
    resolve: {
      alias: {
        '@': '/src', // shortcut to src folder
      },
    },
  }
})