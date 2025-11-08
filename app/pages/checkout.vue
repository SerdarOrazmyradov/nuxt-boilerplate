<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

    <div v-if="cartStore.isEmpty" class="text-center py-12">
      <Icon name="ph:shopping-cart-simple" size="64" class="mx-auto text-gray-400 mb-4" />
      <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
      <p class="text-gray-600 dark:text-gray-400 mb-6">Add some items to your cart before checking out</p>
      <NuxtLink to="/products" class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
        Shop Products
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Checkout Form -->
      <div class="lg:col-span-2">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <!-- Contact Information -->
          <div class="mb-8">
            <h2 class="text-xl font-medium text-gray-900 dark:text-white mb-4">Contact Information</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="checkoutInfo.email"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label for="phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone (Optional)</label>
                <input 
                  type="tel" 
                  id="phone" 
                  v-model="checkoutInfo.phone"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="(123) 456-7890"
                />
              </div>
            </div>
          </div>

          <!-- Shipping Address -->
          <div class="mb-8">
            <h2 class="text-xl font-medium text-gray-900 dark:text-white mb-4">Shipping Address</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label for="firstName" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  v-model="checkoutInfo.firstName"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="John"
                />
              </div>
              <div>
                <label for="address" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
                <input 
                  type="text" 
                  id="address" 
                  v-model="checkoutInfo.address"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="1234 Main St"
                />
              </div>
              <div>
                <label for="apartment" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Apartment, suite, etc. (Optional)</label>
                <input 
                  type="text" 
                  id="apartment" 
                  v-model="checkoutInfo.apartment"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Apt 1B"
                />
              </div>
              <div>
                <label for="city" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
                <input 
                  type="text" 
                  id="city" 
                  v-model="checkoutInfo.city"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="New York"
                />
              </div>
              <div>
                <label for="state" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State</label>
                <input 
                  type="text" 
                  id="state" 
                  v-model="checkoutInfo.state"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="NY"
                />
              </div>
              <div>
                <label for="zipCode" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ZIP Code</label>
                <input 
                  type="text" 
                  id="zipCode" 
                  v-model="checkoutInfo.zipCode"
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="10001"
                />
              </div>
            </div>
          </div>

          <!-- Payment Method -->
          <div class="mb-8">
            <h2 class="text-xl font-medium text-gray-900 dark:text-white mb-4">Payment Method</h2>
            <div class="space-y-4">
              <div>
                <label class="flex items-center">
                  <input 
                    type="radio" 
                    v-model="checkoutInfo.paymentMethod" 
                    value="credit-card"
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span class="ml-2 text-gray-700 dark:text-gray-300">Credit Card</span>
                </label>
              </div>
              
              <div v-if="checkoutInfo.paymentMethod === 'credit-card'" class="ml-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                  <label for="cardNumber" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Card Number</label>
                  <input 
                    type="text" 
                    id="cardNumber" 
                    v-model="checkoutInfo.cardNumber"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="4242 4242 4242 4242"
                  />
                </div>
                <div>
                  <label for="expiryDate" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Expiry Date</label>
                  <input 
                    type="text" 
                    id="expiryDate" 
                    v-model="checkoutInfo.expiryDate"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label for="cvv" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CVV</label>
                  <input 
                    type="text" 
                    id="cvv" 
                    v-model="checkoutInfo.cvv"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="123"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-6">
          <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Order Summary</h2>

          <!-- Cart Items Preview -->
          <ul class="divide-y divide-gray-200 dark:divide-gray-700 max-h-96 overflow-y-auto">
            <li 
              v-for="item in cartStore.items" 
              :key="item.product.id"
              class="py-4 flex"
            >
              <div class="flex-shrink-0 mr-4">
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-1 w-16 h-16 flex items-center justify-center">
                  <NuxtImg 
                    :src="item.product.thumbnail" 
                    :alt="item.product.title"
                    class="w-full h-full object-contain"
                    width="60"
                    height="60"
                  />
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900 dark:text-white truncate">{{ item.product.title }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">Qty: {{ item.quantity }}</p>
                <p class="text-sm font-medium text-gray-900 dark:text-white">${{ (item.product.price * item.quantity).toFixed(2) }}</p>
              </div>
            </li>
          </ul>

          <div class="mt-6 space-y-4">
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

          <button 
            @click="placeOrder"
            :disabled="!isFormValid"
            class="w-full mt-6 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Place Order
          </button>

          <NuxtLink 
            to="/cart"
            class="block w-full mt-3 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-center"
          >
            Back to Cart
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();

useHead({
  title: 'Checkout',
});

// Form data
const checkoutInfo = reactive({
  email: '',
  phone: '',
  firstName: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  zipCode: '',
  paymentMethod: 'credit-card',
  cardNumber: '',
  expiryDate: '',
  cvv: ''
});

const calculateTax = () => {
  // Simple tax calculation (8.5% of subtotal)
  return cartStore.cartTotal * 0.085;
};

const isFormValid = computed(() => {
  // Basic validation - could be expanded
  return (
    checkoutInfo.email && 
    checkoutInfo.firstName && 
    checkoutInfo.address && 
    checkoutInfo.city && 
    checkoutInfo.state && 
    checkoutInfo.zipCode &&
    (checkoutInfo.paymentMethod !== 'credit-card' || 
      (checkoutInfo.cardNumber && checkoutInfo.expiryDate && checkoutInfo.cvv))
  );
});

const placeOrder = () => {
  // In a real app, this would process the order
  alert('Order placed successfully!');
  console.log('Order details:', {
    items: cartStore.items,
    total: cartStore.cartTotal + calculateTax(),
    shippingInfo: checkoutInfo
  });
  
  // Clear the cart after order
  cartStore.clearCart();
  
  // Redirect to order confirmation
  // In a real app, you'd have an order confirmation page
  navigateTo('/order-confirmation');
};
</script>