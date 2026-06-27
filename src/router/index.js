import { auth } from '@/firebase/config'
import HomeView from '@/Views/HomeView.vue'
import LoginView from '@/Views/LoginView.vue'
import RigistarView from '@/Views/RigistarView.vue'
import CreatePostView from '@/Views/CreatePostView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'login',
      path: '/login',
      component: LoginView,
      meta: {
        requiresAuth: false,
      },
    },
    {
      name: 'registar',
      path: '/register',
      component: RigistarView,
      meta: {
        requiresAuth: false,
      },
    },
    {
      name: 'home',
      path: '/home',
      component: HomeView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      name: 'createPost',
      path: '/createPost',
      component: CreatePostView,
      meta: {
        requiresAuth: true,
      },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const user = auth.currentUser

  if (to.meta.requiresAuth && !user) {
    next('/login')
  } else {
    next()
  }
})

export default router
