import { createRouter, createWebHistory } from 'vue-router'
import App from '../App.vue'  // ODER eine existierende .vue Datei

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: App  // Verwende was du hast
    }
  ]
})

export default router
