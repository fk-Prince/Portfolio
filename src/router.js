import { createRouter, createWebHistory } from 'vue-router'
import { closePopup, popup } from './lib/popup'
import HomePage from './pages/HomePage.vue'
import ProjectsPage from './pages/ProjectsPage.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage, meta: { title: 'Prince S. | Full Stack Developer' } },
    { path: '/projects', component: ProjectsPage, meta: { title: 'Projects | Prince S.' } },
    { path: '/:rest(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from, saved) => (to.hash ? false : (saved ?? { top: 0, behavior: 'instant' })),
})

router.beforeEach(() => {
  if (!popup.value) return true
  closePopup()
  return false
})

router.afterEach((to) => {
  document.title = to.meta.title
})
