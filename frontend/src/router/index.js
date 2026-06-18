import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
    { path: '/', component: () =>
            import ('@/views/Home.vue') },
    { path: '/login', component: () =>
            import ('@/views/Login.vue') },
    {
        path: '/auth/callback',
        component: () =>
            import ('@/views/AuthCallback.vue'),
    },
    {
        path: '/dashboard',
        component: () =>
            import ('@/views/Dashboard.vue'),
        meta: { requiresAuth: true },
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

router.beforeEach(async(to) => {
    const auth = useAuthStore()

    if (to.meta.requiresAuth && !auth.isLoggedIn) {
        return { path: '/login' }
    }
})

export default router