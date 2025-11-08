<script setup lang="ts">
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

const { fetchData } = useApiService();
const router = useRouter();
const users = ref<User[] | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);
const cacheInfo = ref('');

const fetchUsers = async () => {
  loading.value = true;
  error.value = null;
  
  try {
    // Fetch users from JSONPlaceholder API with caching
    users.value = await fetchData<User[]>(
      'https://jsonplaceholder.typicode.com/users',
      {},
      { 
        enabled: true, 
        expiryMinutes: 30,
        cacheKey: 'users-api-cache' 
      }
    );
    
    // Check if the data came from cache
    const cache = useSessionStorageCache();
    const cachedData = cache.getItem('users-api-cache');
    
    if (cachedData && JSON.stringify(cachedData) === JSON.stringify(users.value)) {
      cacheInfo.value = 'Data loaded from cache';
    } else {
      cacheInfo.value = 'Data loaded from API';
    }
  } catch (err) {
    error.value = 'Failed to fetch users: ' + (err as Error).message;
    console.error('Error fetching users:', err);
  } finally {
    loading.value = false;
  }
};

// Fetch users on component mount
onMounted(() => {
  fetchUsers();
});

// Clear cache function
const clearCache = () => {
  const cache = useSessionStorageCache();
  cache.clear();
  cacheInfo.value = 'Cache cleared';
  users.value = null;
  fetchUsers(); // Fetch again after clearing cache
};

// Navigate to user detail page
const goToUserDetail = (userId: number) => {
  router.push(`/user/${userId}`);
};

useHead({
  title: 'API Cache Demo',
  meta: [
    { name: 'description', content: 'Demo page for API caching with session storage' }
  ]
});

definePageMeta({
  layout: 'default',
});
</script>

<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-6">API Cache Demo with Session Storage</h1>
    
    <div class="mb-6">
      <button 
        @click="fetchUsers"
        :disabled="loading"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-4 disabled:opacity-50"
      >
        {{ loading ? 'Loading...' : 'Refresh Data' }}
      </button>
      
      <button 
        @click="clearCache"
        class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
      >
        Clear Cache
      </button>
    </div>
    
    <div v-if="cacheInfo" class="mb-4 p-3 bg-yellow-100 text-yellow-800 rounded">
      {{ cacheInfo }}
    </div>
    
    <div v-if="error" class="mb-4 p-3 bg-red-100 text-red-800 rounded">
      {{ error }}
    </div>
    
    <div v-if="loading" class="flex justify-center items-center h-32">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
    
    <div v-else-if="users && users.length > 0" class="overflow-x-auto">
      <table class="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead>
          <tr class="bg-gray-100">
            <th class="py-2 px-4 border-b text-left">ID</th>
            <th class="py-2 px-4 border-b text-left">Name</th>
            <th class="py-2 px-4 border-b text-left">Username</th>
            <th class="py-2 px-4 border-b text-left">Email</th>
            <th class="py-2 px-4 border-b text-left">City</th>
            <th class="py-2 px-4 border-b text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50">
            <td class="py-2 px-4 border-b">{{ user.id }}</td>
            <td class="py-2 px-4 border-b">{{ user.name }}</td>
            <td class="py-2 px-4 border-b">{{ user.username }}</td>
            <td class="py-2 px-4 border-b">{{ user.email }}</td>
            <td class="py-2 px-4 border-b">{{ user.address.city }}</td>
            <td class="py-2 px-4 border-b">
              <button 
                @click="goToUserDetail(user.id)"
                class="text-blue-600 hover:text-blue-900 font-medium"
              >
                View Details
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div v-else-if="!loading" class="text-center py-8 text-gray-500">
      No users data available
    </div>
  </div>
</template>