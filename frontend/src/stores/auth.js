import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/plugins/axios'

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const token = ref(localStorage.getItem('auth_token') || null)

    const isLoggedIn = computed(() => !!token.value)

    function setToken(newToken) {
        token.value = newToken
        localStorage.setItem('auth_token', newToken)
    }

    async function fetchUser() {
        try {
            const { data } = await api.get('/user')
            user.value = data
        } catch {
            logout()
        }
    }

    async function logout() {
        try {
            await api.delete('/logout')
        } finally {
            user.value = null
            token.value = null
            localStorage.removeItem('auth_token')
        }
    }

    return { user, token, isLoggedIn, setToken, fetchUser, logout }
})