<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">Your Shopping Cart</h1>

    <!-- Empty Cart State -->
    <div v-if="cartStore.isEmpty" class="text-center py-12">
      <Icon name="ph:shopping-cart-simple" size="64" class="mx-auto text-gray-400 mb-4" />
      <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
      <p class="text-gray-600 dark:text-gray-400 mb-6">Looks like you haven't added anything to your cart yet</p>
      <NuxtLink to="/products" class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
        Continue Shopping
      </NuxtLink>
    </div>

    <!-- Cart Items -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <ul class="divide-y divide-gray-200 dark:divide-gray-700">
            <li 
              v-for="item in cartStore.items" 
              :key="item.product.id"
              class="p-6 flex flex-col sm:flex-row"
            >
              <!-- Product Image -->
              <div class="mb-4 sm:mb-0 sm:mr-6 flex-shrink-0">
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-2 w-32 h-32 flex items-center justify-center">
                  <NuxtImg 
                    :src="item.product.thumbnail" 
                    :alt="item.product.title"
                    class="w-full h-full object-contain"
                    width="120"
                    height="120"
                  />
                </div>
              </div>

              <!-- Product Info -->
              <div class="flex-1">
                <div class="flex justify-between">
                  <div>
                    <h3 class="text-lg font-medium text-gray-900 dark:text-white">
                      {{ item.product.title }}
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">
                      ${{ item.product.price.toFixed(2) }}
                    </p>
                  </div>
                  <button 
                    @click="cartStore.removeFromCart(item.product.id)"
                    class="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Icon name="ph:x-bold" size="20" />
                  </button>
                </div>

                <!-- Quantity Controls -->
                <div class="mt-4 flex items-center">
                  <button 
                    @click="updateQuantity(item.product.id, item.quantity - 1)"
                    :disabled="item.quantity <= 1"
                    class="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-l-md bg-gray-100 dark:bg-gray-700 disabled:opacity-50"
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    :value="item.quantity"
                    @input="handleQuantityChange(item.product.id, $event)"
                    class="w-16 h-10 text-center border-y border-gray-300 dark:border-gray-600 dark:bg-gray-800"
                    min="1"
                    :max="item.product.stock"
                  />
                  <button 
                    @click="updateQuantity(item.product.id, item.quantity + 1)"
                    :disabled="item.quantity >= item.product.stock"
                    class="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-r-md bg-gray-100 dark:bg-gray-700 disabled:opacity-50"
                  >
                    +
                  </button>
                  <p class="ml-4 text-gray-600 dark:text-gray-400">
                    <span v-if="item.product.stock > 0 && item.quantity > item.product.stock" class="text-red-500">
                      Only {{ item.product.stock }} available
                    </span>
                    <span v-else-if="item.product.stock <= 0" class="text-red-500">
                      Out of stock
                    </span>
                  </p>
                </div>
              </div>

              <!-- Price -->
              <div class="mt-4 sm:mt-0 sm:ml-6 flex items-start">
                <p class="text-lg font-medium text-gray-900 dark:text-white">
                  ${{ (item.product.price * item.quantity).toFixed(2) }}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-6">
          <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Order Summary</h2>

          <div class="space-y-4">
            <div class="flex justify-between">
              <p class="text-gray-600 dark:text-gray-400">Subtotal</p>
              <p class="font-medium text-gray-900 dark:text-white">${{ cartStore.cartTotal.toFixed(2) }}</p>
            </div>
            
            <div class="flex justify-between">
              <p class="text-gray-600 dark:text-gray-400">Shipping</p>
              <p class="font-medium text-gray-900 dark:text-white">Free</p>
            </div>
            
            <div class="flex justify-between">
              <p class="text-gray-600 dark:text-gray-400">Tax</p>
              <p class="font-medium text-gray-900 dark:text-white">${{ calculateTax().toFixed(2) }}</p>
            </div>
            
            <div class="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between">
              <p class="text-lg font-medium text-gray-900 dark:text-white">Total</p>
              <p class="text-lg font-medium text-gray-900 dark:text-white">
                ${{ (cartStore.cartTotal + calculateTax()).toFixed(2) }}
              </p>
            </div>
          </div>

          <div class="mt-6">
            <NuxtLink 
              to="/checkout" 
              class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              Checkout
            </NuxtLink>
          </div>

          <button 
            @click="cartStore.clearCart"
            class="w-full mt-3 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();

useHead({
  title: 'Shopping Cart',
});

const calculateTax = () => {
  // Simple tax calculation (8.5% of subtotal)
  return cartStore.cartTotal * 0.085;
};

const updateQuantity = (productId: number, newQuantity: number) => {
  if (newQuantity <= 0) {
    cartStore.removeFromCart(productId);
  } else {
    cartStore.updateQuantity(productId, newQuantity);
  }
};

const handleQuantityChange = (productId: number, event: Event) => {
  const target = event.target as HTMLInputElement;
  const newQuantity = parseInt(target.value);
  if (!isNaN(newQuantity)) {
    updateQuantity(productId, newQuantity);
  }
};
</script>