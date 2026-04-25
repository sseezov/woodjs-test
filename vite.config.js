import { defineConfig } from 'vite'

export default defineConfig({
  esbuild: {
    jsxFactory: 'h',
    jsxInject: `import { h, Fragment } from '/src/core/h.js'`,
    jsxFragment: 'Fragment',
  },
})