<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-md mx-auto bg-white rounded-2xl shadow p-6">
      <div class="flex items-center gap-4 mb-6">
        <img v-if="auth.user?.avatar" :src="auth.user.avatar"
          class="w-12 h-12 rounded-full object-cover" />
        <div>
          <p class="font-semibold">{{ auth.user?.name }}</p>
          <p class="text-sm text-gray-500">{{ auth.user?.email }}</p>
        </div>
      </div>
      <button @click="auth.logout().then(() => router.push('/login'))"
        class="w-full bg-red-500 text-white rounded-lg py-2 text-sm hover:bg-red-600 transition">
        Log out
      </button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

onMounted(() => {
  if (!auth.user) auth.fetchUser()
})
</script>