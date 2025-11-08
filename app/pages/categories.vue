<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Categories</h1>
      <p class="text-gray-600 dark:text-gray-400">Browse products by category</p>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="flex justify-center items-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="text-center py-12">
      <p class="text-red-500 text-lg">Error loading categories: {{ error }}</p>
      <button 
        @click="loadCategories" 
        class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        Retry
      </button>
    </div>

    <!-- Categories grid -->
    <div v-else>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <NuxtLink 
          v-for="category in categories" 
          :key="category"
          :to="`/products/category/${category}`"
          class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col items-center p-6"
        >
          <div class="bg-gray-100 dark:bg-gray-700 rounded-full p-4 mb-4 w-16 h-16 flex items-center justify-center">
            <Icon :name="getCategoryIcon(category)" size="32" class="text-blue-500" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white capitalize">
            {{ formatCategoryName(category) }}
          </h3>
          <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {{ getCategoryCount(category) }} products
          </p>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { getAllCategories, getProductsByCategory } = useProductApi();
const loading = ref(true);
const error = ref<string | null>(null);
const categories = ref<string[]>([]);
const categoryCounts = ref<Record<string, number>>({});

useHead({
  title: 'Categories',
});

// Simple mapping of categories to icons
const iconMap: Record<string, string> = {
  'smartphones': 'ph:device-mobile',
  'laptops': 'ph:monitor',
  'fragrances': 'ph:droplets',
  'skincare': 'ph:heart-straight',
  'groceries': 'ph:shopping-bag',
  'home-decoration': 'ph:house',
  'furniture': 'ph:chair',
  'tops': 'ph:t-shirt',
  'womens-dresses': 'ph:person-simple',
  'womens-shoes': 'ph:footprints',
  'mens-shirts': 'ph:t-shirt',
  'mens-shoes': 'ph:footprints',
  'mens-watches': 'ph:watch',
  'womens-watches': 'ph:watch',
  'womens-bags': 'ph:bag',
  'womens-jewellery': 'ph:heart',
  'sunglasses': 'ph:sunglasses',
  'automotive': 'ph:car',
  'motorcycle': 'ph:moped',
  'lighting': 'ph:lightbulb',
};

const getCategoryIcon = (category: string) => {
  return iconMap[category] || 'ph:tag';
};

const formatCategoryName = (category: any) => {
  if (typeof category !== 'string') {
    return String(category || '');
  }
  return category.replace(/-/g, ' ');
};

const getCategoryCount = (category: string) => {
  return categoryCounts.value[category] || 0;
};

const loadCategories = async () => {
  try {
    loading.value = true;
    error.value = null;
    
    categories.value = await getAllCategories();
    
    // Fetch product count for each category
    const counts: Record<string, number> = {};
    for (const category of categories.value) {
      try {
        const response = await getProductsByCategory(category, 0, 0); // limit 0 to just get total
        counts[category] = response.total || 0;
      } catch {
        counts[category] = 0; // If there's an error fetching count, default to 0
      }
    }
    categoryCounts.value = counts;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred';
    console.error('Error loading categories:', err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadCategories();
});
</script>