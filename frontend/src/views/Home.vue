<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Navbar -->
    <nav class="bg-white shadow">
      <div class="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-indigo-600">
          LaraVue OAuth
        </h1>

        <router-link
          to="/login"
          class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Login
        </router-link>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="container mx-auto px-6 py-20">
      <div class="text-center">
        <h1 class="text-5xl font-extrabold text-gray-800 mb-6">
          Laravel + Vue OAuth Authentication
        </h1>

        <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Secure authentication using Google and GitHub OAuth with
          Laravel Sanctum, Socialite, Vue 3, Pinia and Tailwind CSS.
        </p>

        <div class="flex justify-center gap-4 flex-wrap">
          <router-link
            to="/login"
            class="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Get Started
          </router-link>

          <router-link
            to="/dashboard"
            class="bg-white border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
          >
            Dashboard
          </router-link>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="container mx-auto px-6 pb-20">
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-xl shadow">
          <h3 class="text-xl font-bold mb-3">
            Google Login
          </h3>
          <p class="text-gray-600">
            Authenticate users using Google OAuth and Laravel Socialite.
          </p>
        </div>

        <div class="bg-white p-6 rounded-xl shadow">
          <h3 class="text-xl font-bold mb-3">
            GitHub Login
          </h3>
          <p class="text-gray-600">
            Allow developers to sign in with their GitHub account.
          </p>
        </div>

        <div class="bg-white p-6 rounded-xl shadow">
          <h3 class="text-xl font-bold mb-3">
            Sanctum API Auth
          </h3>
          <p class="text-gray-600">
            Secure SPA authentication using Laravel Sanctum.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// No logic needed for now
</script>