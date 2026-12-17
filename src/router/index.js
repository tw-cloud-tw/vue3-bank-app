import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/login/index.vue'),
      meta: { requiresAuth: false },
    },
    // layout 是"壳"：5 个主页面共享底部 tabbar
    {
      path: '/',
      component: () => import('@/views/layout/index.vue'),
      children: [
        { path: '', name: 'home', component: () => import('@/views/home/index.vue')},
        { path: 'wealth', name: 'wealth', component: () => import('@/views/wealth/index.vue')},
        { path: 'life', name: 'life', component: () => import('@/views/life/index.vue') },
        { path: 'credit', name: 'credit', component: () => import('@/views/credit/index.vue') },
        { path: 'user', name: 'user', component: () => import('@/views/user/index.vue') },
      ],
    },

    {
      path: '/personInformation',
      name: 'personInformation',
      component: () => import('@/views/personInformation/index.vue'),
    },
  ],

  scrollBehavior: (to, from, savedPosition) => savedPosition || { top: 0 },

  
})

export default router
