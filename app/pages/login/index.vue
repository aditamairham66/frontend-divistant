<template>
  <div class="max-w-md mx-auto bg-white p-6 rounded shadow">
    <h1 class="text-xl font-bold mb-4">Login</h1>

    <form @submit.prevent="submit">
      <input v-model="email" type="email" placeholder="Email" class="input" />
      <input v-model="password" type="password" placeholder="Password" class="input mt-2" />

      <button class="btn-primary mt-4 w-full">Login</button>
    </form>
  </div>
</template>

<script setup>
import { useAuthStore } from '~/stores/auth';

const email = ref('');
const password = ref('');

const auth = useAuthStore();

const submit = async () => {
  try {
    await auth.login(email.value, password.value);

    navigateTo('/home');
  } catch (error) {
    alert('Login gagal');
  }
};
</script>

<style scoped>
.input {
  @apply w-full border p-2 rounded;
}

.btn-primary {
  @apply bg-blue-500 text-white p-2 rounded;
}
</style>
