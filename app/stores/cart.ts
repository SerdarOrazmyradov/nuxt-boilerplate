import { defineStore } from 'pinia';
import type { Product } from '~/composables/useProductApi';

export interface CartItem {
  product: Product;
  quantity: number;
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    loading: false,
  }),

  getters: {
    cartTotal(): number {
      return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    },
    itemCount(): number {
      return this.items.reduce((count, item) => count + item.quantity, 0);
    },
    isEmpty(): boolean {
      return this.items.length === 0;
    }
  },

  actions: {
    addToCart(product: Product, quantity: number = 1) {
      const existingItem = this.items.find(item => item.product.id === product.id);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        this.items.push({ product, quantity });
      }
      
      // Save to localStorage
      this.saveToLocalStorage();
    },
    
    removeFromCart(productId: number) {
      this.items = this.items.filter(item => item.product.id !== productId);
      this.saveToLocalStorage();
    },
    
    updateQuantity(productId: number, quantity: number) {
      if (quantity <= 0) {
        this.removeItem(productId);
        return;
      }
      
      const item = this.items.find(item => item.product.id === productId);
      if (item) {
        item.quantity = quantity;
        this.saveToLocalStorage();
      }
    },
    
    clearCart() {
      this.items = [];
      this.saveToLocalStorage();
    },
    
    isInCart(productId: number): boolean {
      return this.items.some(item => item.product.id === productId);
    },
    
    getCartItem(productId: number): CartItem | undefined {
      return this.items.find(item => item.product.id === productId);
    },
    
    saveToLocalStorage() {
      if (process.client) {
        try {
          localStorage.setItem('cart-items', JSON.stringify(this.items));
        } catch (e) {
          console.error('Error saving cart to localStorage:', e);
        }
      }
    },
    
    loadFromLocalStorage() {
      if (process.client) {
        try {
          const savedCart = localStorage.getItem('cart-items');
          if (savedCart) {
            this.items = JSON.parse(savedCart);
          }
        } catch (e) {
          console.error('Error loading cart from localStorage:', e);
          this.items = [];
        }
      }
    }
  },
  
  // Initialize cart from localStorage
  hydrate(store, nuxtApp) {
    if (process.client) {
      store.loadFromLocalStorage();
    }
  }
});