<template>
  <div v-if="loading" class="flex justify-center items-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>

  <div v-else-if="error" class="text-center py-12">
    <p class="text-red-500 text-lg">Error loading product: {{ error }}</p>
    <NuxtLink to="/products" class="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
      Back to Products
    </NuxtLink>
  </div>

  <div v-else-if="product" class="container mx-auto px-4 py-8">
    <div class="lg:grid lg:grid-cols-2 lg:gap-12">
      <!-- Product Images -->
      <div class="mb-8 lg:mb-0">
        <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 aspect-square flex items-center justify-center">
          <NuxtImg 
            :src="product.thumbnail" 
            :alt="product.title"
            class="w-full h-full object-contain"
            width="500"
            height="500"
            fit="contain"
          />
        </div>
        
        <!-- Thumbnails -->
        <div class="grid grid-cols-4 gap-2 mt-4">
          <div 
            v-for="(image, index) in product.images" 
            :key="index"
            class="bg-gray-100 dark:bg-gray-700 rounded-lg p-2 aspect-square flex items-center justify-center cursor-pointer hover:opacity-90"
            @click="currentImage = image"
          >
            <NuxtImg 
              :src="image" 
              :alt="`Product image ${index + 1}`"
              class="w-full h-full object-contain"
              width="100"
              height="100"
              fit="contain"
            />
          </div>
        </div>
      </div>

      <!-- Product Information -->
      <div>
        <div class="mb-4">
          <div class="flex justify-between items-start">
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">{{ product.title }}</h1>
            <button 
              @click="toggleWishlist"
              class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              :class="{ 'text-red-500': isWishlisted }"
            >
              <Icon :name="isWishlisted ? 'ph:heart-fill' : 'ph:heart'" size="24" />
            </button>
          </div>
          
          <div class="flex items-center mt-2">
            <div class="flex text-yellow-400">
              <Icon v-for="n in 5" :key="n" :name="n <= Math.floor(product.rating) ? 'ph:star-fill' : 'ph:star'" size="16" />
            </div>
            <span class="ml-2 text-gray-600 dark:text-gray-400">({{ product.rating }})</span>
          </div>
        </div>

        <div class="mb-6">
          <div class="flex items-baseline">
            <span class="text-3xl font-bold text-gray-900 dark:text-white">
              ${{ product.price.toFixed(2) }}
            </span>
            <span 
              v-if="product.discountPercentage && product.discountPercentage > 0" 
              class="ml-3 text-lg text-gray-500 dark:text-gray-400 line-through"
            >
              ${{ ((product.price * 100) / (100 - product.discountPercentage)).toFixed(2) }}
            </span>
            <span 
              v-if="product.discountPercentage && product.discountPercentage > 0" 
              class="ml-3 bg-red-500 text-white text-sm font-bold px-2 py-1 rounded"
            >
              {{ Math.round(product.discountPercentage) }}% OFF
            </span>
          </div>
        </div>

        <div class="mb-6">
          <p class="text-gray-600 dark:text-gray-300 mb-4">{{ product.description }}</p>
          
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Brand</p>
              <p class="font-medium">{{ product.brand }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Category</p>
              <p class="font-medium">{{ product.category }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Availability</p>
              <p class="font-medium" :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'">
                {{ product.stock > 0 ? `${product.stock} in stock` : 'Out of stock' }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex flex-1">
            <button 
              @click="decreaseQuantity" 
              :disabled="quantity <= 1"
              class="border border-gray-300 dark:border-gray-600 px-4 py-2 bg-gray-100 dark:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              -
            </button>
            <input 
              type="number" 
              v-model="quantity" 
              min="1" 
              :max="product.stock"
              class="border-y border-gray-300 dark:border-gray-600 dark:bg-gray-800 w-full text-center"
            />
            <button 
              @click="increaseQuantity" 
              :disabled="quantity >= product.stock"
              class="border border-gray-300 dark:border-gray-600 px-4 py-2 bg-gray-100 dark:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              +
            </button>
          </div>
          <button 
            @click="addToCart"
            :disabled="cartStore.isInCart(product.id) || product.stock <= 0"
            :class="{
              'bg-blue-500 hover:bg-blue-600': !cartStore.isInCart(product.id) && product.stock > 0,
              'bg-gray-300 cursor-not-allowed': cartStore.isInCart(product.id) || product.stock <= 0
            }"
            class="px-6 py-2 text-white rounded-lg transition-colors duration-200 flex items-center justify-center"
          >
            <Icon v-if="cartStore.isInCart(product.id)" name="ph:check-bold" size="20" class="mr-2" />
            {{ 
              cartStore.isInCart(product.id) 
                ? 'Added to Cart' 
                : (product.stock <= 0 ? 'Out of Stock' : 'Add to Cart') 
            }}
          </button>
        </div>
      </div>
    </div>

    <!-- Additional Information -->
    <div class="mt-12">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Details</h2>
      <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Specifications</h3>
        <table class="w-full">
          <tr class="border-b border-gray-200 dark:border-gray-600">
            <td class="py-2 px-4 text-gray-600 dark:text-gray-300">Category</td>
            <td class="py-2 px-4 font-medium">{{ product.category }}</td>
          </tr>
          <tr class="border-b border-gray-200 dark:border-gray-600">
            <td class="py-2 px-4 text-gray-600 dark:text-gray-300">Brand</td>
            <td class="py-2 px-4 font-medium">{{ product.brand }}</td>
          </tr>
          <tr class="border-b border-gray-200 dark:border-gray-600">
            <td class="py-2 px-4 text-gray-600 dark:text-gray-300">Stock</td>
            <td class="py-2 px-4 font-medium">{{ product.stock }}</td>
          </tr>
          <tr class="border-b border-gray-200 dark:border-gray-600">
            <td class="py-2 px-4 text-gray-600 dark:text-gray-300">Rating</td>
            <td class="py-2 px-4 font-medium">{{ product.rating }}/5</td>
          </tr>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useProductApi';
import { useCartStore } from '@/stores/cart';

const route = useRoute();
const { getProductById } = useProductApi();
const loading = ref(true);
const error = ref<string | null>(null);
const product = ref<Product | null>(null);
const quantity = ref(1);
const currentImage = ref('');
const cartStore = useCartStore();
const isWishlisted = ref(false);

// Extract product ID from route
const productId = computed(() => {
  const id = Array.isArray(route.params.id) ? route.params.id[0] : route.params.id;
  return parseInt(id || '0');
});

useHead({
  title: product.value?.title || 'Product Detail',
});

const loadProduct = async () => {
  try {
    loading.value = true;
    error.value = null;
    
    product.value = await getProductById(productId.value);
    currentImage.value = product.value.thumbnail;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred';
    console.error('Error loading product:', err);
  } finally {
    loading.value = false;
  }
};

const addToCart = () => {
  if (product.value && !cartStore.isInCart(product.value.id) && product.value.stock > 0) {
    cartStore.addToCart(product.value, quantity.value);
  }
};

const increaseQuantity = () => {
  if (product.value && quantity.value < product.value.stock) {
    quantity.value++;
  }
};

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--;
  }
};

const toggleWishlist = () => {
  isWishlisted.value = !isWishlisted.value;
};

onMounted(() => {
  loadProduct();
});

watch(() => route.params.id, () => {
  loadProduct();
});
</script>