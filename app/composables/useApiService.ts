export interface ApiCacheOptions {
  enabled?: boolean;
  expiryMinutes?: number;
  cacheKey?: string;
}

export const useApiService = () => {
  const cache = useSessionStorageCache();
  
  const fetchData = async <T>(
    url: string, 
    options: RequestInit = {}, 
    cacheOptions: ApiCacheOptions = {}
  ): Promise<T> => {
    // Default cache options
    const {
      enabled = true,
      expiryMinutes = 30,
      cacheKey = `api:${url}`
    } = cacheOptions;
    
    // Try to get from cache first
    if (enabled) {
      const cachedData = cache.getItem(cacheKey);
      if (cachedData) {
        console.log(`Cache hit for: ${cacheKey}`);
        return cachedData as T;
      }
    }
    
    console.log(`Cache miss for: ${cacheKey}, fetching from API...`);
    
    try {
      // Fetch from API
      const response = await $fetch<T>(url, {
        ...options,
        // Add error handling
        onResponseError({ response }) {
          console.error(`API error for ${url}:`, response.status, response.statusText);
        }
      });
      
      // Cache the response if caching is enabled
      if (enabled && response) {
        cache.setItem(cacheKey, response, expiryMinutes);
        console.log(`Cached response for: ${cacheKey}`);
      }
      
      return response;
    } catch (error) {
      console.error(`Failed to fetch ${url}:`, error);
      throw error;
    }
  };

  return {
    fetchData
  };
};