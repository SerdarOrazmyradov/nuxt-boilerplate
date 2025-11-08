// ~/plugins/session-storage.client.ts
// Client-side plugin to handle session storage operations

export default defineNuxtPlugin(() => {
  const nuxtApp = useNuxtApp();
  
  // Add a method to clear cache when needed
  nuxtApp.$clearApiCache = () => {
    if (process.client) {
      try {
        sessionStorage.clear();
        console.log('Session storage cache cleared');
      } catch (error) {
        console.warn('Could not clear session storage:', error);
      }
    }
  };
  
  // Log current cache size
  nuxtApp.$getCacheSize = () => {
    if (process.client) {
      try {
        let size = 0;
        for (let i = 0; i < sessionStorage.length; i++) {
          const key = sessionStorage.key(i);
          if (key) {
            const value = sessionStorage.getItem(key);
            size += key.length + (value?.length || 0);
          }
        }
        return size;
      } catch (error) {
        console.warn('Could not get session storage size:', error);
        return 0;
      }
    }
    return 0;
  };
});