<template>
  <div>
    <input v-model="search" placeholder="Search..." class="input mb-4" />

    <NuxtLink v-if="auth.isLoggedIn" to="/books/create" class="btn-primary mb-4 inline-block">
      + Add Book
    </NuxtLink>

    <div v-for="book in books" :key="book.id" class="bg-white p-4 rounded shadow mb-2">
      <NuxtLink :to="`/home/${book.id}`" class="font-bold">
        {{ book.title }}
      </NuxtLink>
      <p class="text-sm text-gray-500">{{ book.author }}</p>
    </div>

    <!-- Pagination -->
    <div class="flex gap-2 justify-center mt-6" v-if="totalPage > 1">
      <button v-for="page in totalPage" :key="page" @click="changePage(page)" class="px-3 py-1 border rounded"
        :class="page === currentPage ? 'bg-green-500 text-white' : ''">
        {{ page }}
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  middleware: 'auth',
})

const auth = useAuthStore()

const search = ref('')
const books = ref([])

const currentPage = ref(1)
const totalPage = ref(1)

async function fetchBooks() {
  const res = await useApi('/book', {
    query: {
      search: search.value,
      page: currentPage.value,
    },
  })

  books.value = res.data
  totalPage.value = res.paging.total_page
  currentPage.value = res.paging.current_page
}

// search langsung fetch + reset page
watch(search, () => {
  currentPage.value = 1
  fetchBooks()
})

function changePage(page) {
  if (page === currentPage.value) return
  currentPage.value = page
  fetchBooks()
}

onMounted(fetchBooks)
</script>

<style scoped>
.input {
  @apply w-full border p-2 rounded;
}

.btn-primary {
  @apply bg-green-500 text-white p-2 rounded;
}
</style>
