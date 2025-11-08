export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const useProductApi = () => {
  const apiService = useApiService();
  
  const getProducts = async (limit: number = 20, skip: number = 0): Promise<ProductResponse> => {
    try {
      const response = await apiService.fetchData<ProductResponse>(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
        { enabled: true, expiryMinutes: 30 }
      );
      
      return response;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  };

  const getProductById = async (id: number): Promise<Product> => {
    try {
      const response = await apiService.fetchData<Product>(
        `https://dummyjson.com/products/${id}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
        { enabled: true, expiryMinutes: 30 }
      );
      
      return response;
    } catch (error) {
      console.error(`Error fetching product with id ${id}:`, error);
      throw error;
    }
  };

  const getProductsByCategory = async (category: string, limit: number = 20, skip: number = 0): Promise<ProductResponse> => {
    try {
      const response = await apiService.fetchData<ProductResponse>(
        `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
        { enabled: true, expiryMinutes: 30 }
      );
      
      return response;
    } catch (error) {
      console.error(`Error fetching products for category ${category}:`, error);
      throw error;
    }
  };

  const getAllCategories = async (): Promise<string[]> => {
    try {
      const response = await apiService.fetchData<string[]>(
        'https://dummyjson.com/products/categories',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
        { enabled: true, expiryMinutes: 60 }
      );
      
      return response;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  };

  const searchProducts = async (query: string): Promise<ProductResponse> => {
    try {
      const response = await apiService.fetchData<ProductResponse>(
        `https://dummyjson.com/products/search?q=${query}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        },
        { enabled: true, expiryMinutes: 30 }
      );
      
      return response;
    } catch (error) {
      console.error(`Error searching products for query ${query}:`, error);
      throw error;
    }
  };

  return {
    getProducts,
    getProductById,
    getProductsByCategory,
    getAllCategories,
    searchProducts
  };
};