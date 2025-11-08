<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <div class="relative pb-[100%]"> <!-- Square aspect ratio -->
      <NuxtImg 
        :src="product.thumbnail" 
        :alt="product.title"
        class="w-full h-full object-cover"
        width="300"
        height="300"
        fit="cover"
      />
      <div 
        v-if="product.discountPercentage && product.discountPercentage > 0" 
        class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded"
      >
        {{ Math.round(product.discountPercentage) }}% OFF
      </div>
    </div>
    <div class="p-4">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2">
          {{ product.title }}
        </h3>
      </div>
      <p class="text-gray-500 dark:text-gray-400 text-xs mb-3 line-clamp-2">
        {{ product.description }}
      </p>
      <div class="flex justify-between items-center">
        <div>
          <span class="text-lg font-bold text-gray-900 dark:text-white">
            ${{ (product.price).toFixed(2) }}
          </span>
          <span 
            v-if="product.discountPercentage && product.discountPercentage > 0" 
            class="ml-2 text-sm text-gray-500 dark:text-gray-400 line-through"
          >
            ${{ ((product.price * 100) / (100 - product.discountPercentage)).toFixed(2) }}
          </span>
        </div>
        <button 
          @click="addToCart"
          :disabled="cartStore.isInCart(product.id)"
          :class="{
            'bg-blue-500 hover:bg-blue-600': !cartStore.isInCart(product.id),
            'bg-gray-300 cursor-not-allowed': cartStore.isInCart(product.id)
          }"
          class="px-3 py-1 text-sm text-white rounded-lg transition-colors duration-200"
        >
          {{ cartStore.isInCart(product.id) ? 'Added' : 'Add to Cart' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useProductApi';
import { useCartStore } from '@/stores/cart';

interface Props {
  product: Product;
}

const props = defineProps<Props>();
const cartStore = useCartStore();

const addToCart = () => {
  if (!cartStore.isInCart(props.product.id)) {
    cartStore.addToCart(props.product, 1);
  }
};
</script>