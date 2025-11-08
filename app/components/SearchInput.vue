<template>
  <div class="relative">
    <form @submit.prevent="performSearch">
      <div class="relative">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search products..."
          class="w-full px-4 py-2 pl-10 pr-10 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
        />
        <Icon name="ph:magnifying-glass" size="20" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <button 
          v-if="searchQuery" 
          type="button"
          @click="clearSearch"
          class="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <Icon name="ph:x-bold" size="16" />
        </button>
        <button 
          type="submit"
          class="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-500 text-white rounded p-1 hover:bg-blue-600"
        >
          <Icon name="ph:arrow-right" size="16" />
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
const searchQuery = ref('');

const performSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/search?q=${encodeURIComponent(searchQuery.value.trim())}`);
  }
};

const clearSearch = () => {
  searchQuery.value = '';
};
</script>