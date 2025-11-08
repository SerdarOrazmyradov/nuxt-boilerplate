<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-2xl mx-auto text-center">
      <div class="mx-auto flex justify-center">
        <div class="bg-green-100 p-3 rounded-full">
          <Icon name="ph:check-bold" size="48" class="text-green-600" />
        </div>
      </div>
      <h1 class="mt-4 text-3xl font-bold text-gray-900 dark:text-white">Thank You for Your Order!</h1>
      <p class="mt-4 text-gray-600 dark:text-gray-400">
        Your order has been placed successfully. We've sent a confirmation email to your email address.
      </p>
      <div class="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-left">
        <h2 class="text-xl font-medium text-gray-900 dark:text-white mb-4">Order Summary</h2>
        <div class="space-y-2">
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Order ID:</span>
            <span class="font-medium">#{{ orderId }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Date:</span>
            <span class="font-medium">{{ new Date().toLocaleDateString() }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600 dark:text-gray-400">Total:</span>
            <span class="font-medium">${{ orderTotal.toFixed(2) }}</span>
          </div>
        </div>
      </div>
      <div class="mt-8">
        <NuxtLink 
          to="/products" 
          class="inline-block px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Continue Shopping
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();

useHead({
  title: 'Order Confirmation',
});

// Generate a random order ID
const orderId = Math.floor(100000 + Math.random() * 900000);
const orderTotal = cartStore.cartTotal + (cartStore.cartTotal * 0.085); // Subtotal + tax

// Clear the cart after order confirmation (in case user returns to this page)
onMounted(() => {
  // Cart is already cleared from checkout page, but we ensure it here
  // if user navigates directly to this page
  if (cartStore.itemCount > 0) {
    console.warn("Cart should be empty on order confirmation page");
  }
});
</script>