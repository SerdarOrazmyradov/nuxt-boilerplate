<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Search Products</h1>
      <div class="mt-4 max-w-2xl mx-auto">
        <div class="relative">
          <input
            v-model="searchQuery"
            @input="debouncedSearch"
            type="text"
            placeholder="Search for products..."
            class="w-full px-4 py-3 pl-12 pr-10 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
          />
          <Icon name="ph:magnifying-glass" size="24" class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <button 
            v-if="searchQuery" 
            @click="clearSearch"
            class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <Icon name="ph:x-bold" size="24" />
          </button>
        </div>
      </div>
    </div>

    <!-- Search results -->
    <div v-if="searchQuery">
      <!-- Loading state -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="text-center py-12">
        <p class="text-red-500 text-lg">Error searching products: {{ error }}</p>
        <button 
          @click="performSearch" 
          class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Retry
        </button>
      </div>

      <!-- No results -->
      <div v-else-if="results.length === 0 && searchQuery" class="text-center py-12">
        <Icon name="ph:shopping-cart-simple" size="64" class="mx-auto text-gray-400 mb-4" />
        <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-2">No products found</h2>
        <p class="text-gray-600 dark:text-gray-400">
          We couldn't find any products matching "{{ searchQuery }}". Try a different search term.
        </p>
      </div>

      <!-- Results -->
      <div v-else-if="results.length > 0" class="mb-8">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Search results for "{{ searchQuery }}" <span class="text-gray-500">({{ totalResults }} results)</span>
        </h2>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <ProductCard 
            v-for="product in results" 
            :key="product.id" 
            :product="product"
          />
        </div>
      </div>
    </div>

    <!-- Popular searches or recent searches when no query -->
    <div v-else class="text-center py-12">
      <Icon name="ph:magnifying-glass" size="64" class="mx-auto text-gray-400 mb-4" />
      <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Search for products</h2>
      <p class="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
        Search for products by name, brand, or category. Start typing in the search box above to find what you're looking for.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const { searchProducts } = useProductApi();
const route = useRoute();
const searchQuery = ref(route.query.q ? String(route.query.q) : '');
const results = ref<any[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const totalResults = ref(0);

useHead({
  title: 'Search Products',
});

onMounted(() => {
  if (searchQuery.value) {
    performSearch();
  }
});

// Watch for route changes
watch(() => route.query.q, (newQuery) => {
  searchQuery.value = newQuery ? String(newQuery) : '';
  if (newQuery) {
    performSearch();
  } else {
    results.value = [];
    totalResults.value = 0;
  }
});

// Debounce search to avoid too many API calls
const debouncedSearch = useDebounceFn(async () => {
  if (searchQuery.value.trim()) {
    await performSearch();
  } else {
    results.value = [];
    totalResults.value = 0;
  }
}, 500);

const performSearch = async () => {
  try {
    loading.value = true;
    error.value = null;
    
    const response = await searchProducts(searchQuery.value.trim());
    results.value = response.products;
    totalResults.value = response.total;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred';
    console.error('Error searching products:', err);
  } finally {
    loading.value = false;
  }
};

const clearSearch = () => {
  searchQuery.value = '';
  navigateTo('/search');
  results.value = [];
  totalResults.value = 0;
};
</script>