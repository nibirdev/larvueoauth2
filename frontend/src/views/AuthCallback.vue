<template>
  <div class="min-h-screen flex items-center justify-center">
    <p class="text-gray-500">{{ message }}</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const message = ref('Signing you in...')

onMounted(async () => {
  const params = new URLSearchParams(window.location.search)
  const token = params.get('token')
  const error = params.get('error')

  if (error || !token) {
    message.value = 'Login failed. Redirecting...'
    setTimeout(() => router.push('/login'), 2000)
    return
  }

  auth.setToken(token)
  await auth.fetchUser()
  router.push('/dashboard')
})
</script>