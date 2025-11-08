interface CacheItem {
  data: any;
  timestamp: number;
  expiry: number;
}

export const useSessionStorageCache = () => {
  const setItem = (key: string, data: any, expiryMinutes: number = 30) => {
    if (typeof window === 'undefined') return;
    
    const expiryTime = expiryMinutes * 60 * 1000; // Convert minutes to milliseconds
    const cacheItem: CacheItem = {
      data,
      timestamp: Date.now(),
      expiry: Date.now() + expiryTime
    };
    
    try {
      sessionStorage.setItem(key, JSON.stringify(cacheItem));
    } catch (error) {
      console.warn('Session storage not available:', error);
    }
  };

  const getItem = (key: string) => {
    if (typeof window === 'undefined') return null;
    
    try {
      const cached = sessionStorage.getItem(key);
      if (!cached) return null;
      
      const cacheItem: CacheItem = JSON.parse(cached);
      
      // Check if cache is expired
      if (Date.now() > cacheItem.expiry) {
        removeItem(key);
        return null;
      }
      
      return cacheItem.data;
    } catch (error) {
      console.warn('Session storage not available:', error);
      return null;
    }
  };

  const removeItem = (key: string) => {
    if (typeof window === 'undefined') return;
    
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.warn('Session storage not available:', error);
    }
  };

  const clear = () => {
    if (typeof window === 'undefined') return;
    
    try {
      sessionStorage.clear();
    } catch (error) {
      console.warn('Session storage not available:', error);
    }
  };

  return {
    setItem,
    getItem,
    removeItem,
    clear
  };
};