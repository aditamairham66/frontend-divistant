<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-white shadow p-4 flex justify-between">
      <NuxtLink to="/" class="font-bold">📚 Books</NuxtLink>

      <button v-if="auth.isLoggedIn" @click="auth.logout" class="text-red-500">
        Logout
      </button>
    </nav>

    <main class="p-6 max-w-4xl mx-auto">
      <slot></slot>
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from '~/stores/auth';

const auth = useAuthStore();
</script>
