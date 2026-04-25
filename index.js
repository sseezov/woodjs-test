import { initListeners } from './src/core/handlers.js'
import { mountRoute, setErrorComponent, setRoutes } from './src/core/router.js'
import App from './src/App.jsx'
import PageA from './src/pages/PageA.jsx'
import PageB from './src/pages/PageB.jsx'
import render from './src/core/render.js'
import { initWood } from './src/core/initWood.js'

const routes = [
  { path: '/', component: App, parentSelector: '#app' },
  { path: '/a', component: PageA, parentSelector: '#main' },
  { path: '/b', component: PageB, parentSelector: '#main' },
]

initWood(App, routes, Error)