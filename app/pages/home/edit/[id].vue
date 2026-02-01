<template>
  <div class="max-w-xl mx-auto bg-white p-6 rounded shadow">
    <h1 class="text-xl font-bold mb-4">Edit Buku</h1>

    <form v-if="loaded" @submit.prevent="submit">
      <div class="mb-3">
        <label class="label">Judul</label>
        <input v-model="form.title" class="input" />
        <p v-if="errors.title" class="error">{{ errors.title }}</p>
      </div>

      <div class="mb-3">
        <label class="label">Penulis</label>
        <input v-model="form.author" class="input" />
        <p v-if="errors.author" class="error">{{ errors.author }}</p>
      </div>

      <div class="mb-4">
        <label class="label">Deskripsi</label>
        <textarea v-model="form.description" class="input"></textarea>
        <p v-if="errors.description" class="error">
          {{ errors.description }}
        </p>
      </div>

      <button class="btn-primary w-full">Update</button>
    </form>

    <p v-else>Loading...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

definePageMeta({
  middleware: 'auth',
});

const route = useRoute();
const loaded = ref(false);

const form = reactive({
  title: '',
  author: '',
  description: '',
});

const errors = reactive({});

onMounted(async () => {
  const data = await useApi(`/book/${route.params.id}`);
  Object.assign(form, data);
  loaded.value = true;
});

const validate = () => {
  Object.keys(errors).forEach(k => delete errors[k]);

  if (!form.title) errors.title = 'Judul wajib diisi';
  if (!form.author) errors.author = 'Penulis wajib diisi';
  if (!form.description) errors.description = 'Deskripsi wajib diisi';

  return Object.keys(errors).length === 0;
};

const submit = async () => {
  if (!validate()) return;

  try {
    await useApi(`/book/${route.params.id}`, {
      method: 'PUT',
      body: form,
    });

    navigateTo(`/home/${route.params.id}`);
  } catch {
    alert('Gagal update buku');
  }
};
</script>

<style scoped>
.label {
  @apply block font-medium mb-1;
}
.input {
  @apply w-full border p-2 rounded;
}
.btn-primary {
  @apply bg-blue-600 text-white py-2 rounded;
}
.error {
  @apply text-red-500 text-sm mt-1;
}
</style>
