<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2 capitalize">{{ category }}</h1>
      <p class="text-gray-600 dark:text-gray-400">Browse products in {{ formatCategoryName(category) }}</p>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="flex justify-center items-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="text-center py-12">
      <p class="text-red-500 text-lg">Error loading products: {{ error }}</p>
      <button 
        @click="loadProducts" 
        class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        Retry
      </button>
    </div>

    <!-- Products grid -->
    <div v-else>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in products" 
          :key="product.id" 
          :product="product"
        />
      </div>

      <!-- Load more button -->
      <div class="mt-8 flex justify-center">
        <button 
          v-if="hasMore"
          @click="loadMore"
          :disabled="loadingMore"
          class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ loadingMore ? 'Loading...' : 'Load More' }}
        </button>
        <p v-else-if="!hasMore" class="text-gray-500 dark:text-gray-400">You've reached the end of the products</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { getProductsByCategory } = useProductApi();
const loading = ref(true);
const loadingMore = ref(false);
const error = ref<string | null>(null);
const products = ref<any[]>([]);
const skip = ref(0);
const limit = ref(12);
const hasMore = ref(true);

// Extract category from route
const category = computed(() => {
  const cat = Array.isArray(route.params.category) ? route.params.category[0] : route.params.category;
  return cat || '';
});

useHead({
  title: formatCategoryName(category.value),
});

const formatCategoryName = (category: any) => {
  if (typeof category !== 'string') {
    return String(category || '');
  }
  return category.replace(/-/g, ' ');
};

const loadProducts = async () => {
  try {
    loading.value = true;
    error.value = null;
    
    const response = await getProductsByCategory(category.value, limit.value, skip.value);
    products.value = response.products;
    hasMore.value = response.skip + response.products.length < response.total;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred';
    console.error('Error loading products:', err);
  } finally {
    loading.value = false;
  }
};

const loadMore = async () => {
  try {
    loadingMore.value = true;
    skip.value += limit.value;
    
    const response = await getProductsByCategory(category.value, limit.value, skip.value);
    products.value = [...products.value, ...response.products];
    hasMore.value = response.skip + response.products.length < response.total;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred';
    console.error('Error loading more products:', err);
  } finally {
    loadingMore.value = false;
  }
};

onMounted(() => {
  loadProducts();
});

watch(() => route.params.category, () => {
  skip.value = 0;
  loadProducts();
});
</script>