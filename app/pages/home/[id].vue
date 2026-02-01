<template>
  <div class="bg-white p-6 rounded shadow">
    <h1 class="text-xl font-bold">{{ book.title }}</h1>
    <p class="text-gray-600">{{ book.author }}</p>
    <p class="mt-4">{{ book.description }}</p>

    <div v-if="auth.isLoggedIn" class="mt-4 flex gap-2">
      <NuxtLink :to="`/home/edit/${book.id}`" class="btn-primary">
        Edit
      </NuxtLink>
      <button @click="del" class="btn-danger">Delete</button>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '~/stores/auth';

definePageMeta({
  middleware: 'auth',
});

const route = useRoute();
const auth = useAuthStore();
const book = await useApi(`/book/${route.params.id}`);

const del = async () => {
  if (confirm('Delete book?')) {
    await useApi(`/book/${book.id}`, { method: 'DELETE' });
    navigateTo('/home');
  }
};
</script>

<style scoped>
.btn-primary {
  @apply bg-blue-500 text-white px-3 py-1 rounded;
}

.btn-danger {
  @apply bg-red-500 text-white px-3 py-1 rounded;
}
</style>
