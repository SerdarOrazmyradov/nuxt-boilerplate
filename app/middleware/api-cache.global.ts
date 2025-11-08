// ~/middleware/api-cache.global.ts
// Global middleware to handle API caching during route navigation

export default defineNuxtRouteMiddleware(async (to, from) => {
  // This middleware runs on every route change
  console.log(`Navigating from ${from.path} to ${to.path}`);
  
  // You can add specific caching logic here based on routes
  // For example, you could prefetch data for specific routes
  
  // Example: Prefetch user data when navigating to user detail page
  if (to.path.startsWith('/user/')) {
    const userId = to.params.id;
    if (userId) {
      console.log(`Preparing to cache data for user ${userId}`);
      
      // Optionally prefetch data here if needed
      // const { fetchData } = useApiService();
      // await fetchData(`https://jsonplaceholder.typicode.com/users/${userId}`, {}, {
      //   enabled: true,
      //   expiryMinutes: 30,
      //   cacheKey: `user-${userId}`
      // });
    }
  }
});