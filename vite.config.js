import { defineConfig } from 'vite'

export default defineConfig({
  esbuild: {
    jsxFactory: 'h',
    jsxInject: `import { h } from '/src/core/h.js'`,
  },
})