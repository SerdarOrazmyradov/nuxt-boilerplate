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

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

const route = useRoute();
const router = useRouter();
const { fetchData } = useApiService();

// Extract user ID from route
const userId = parseInt(Array.isArray(route.params.id) ? route.params.id[0] : route.params.id);

const user = ref<User | null>(null);
const posts = ref<Post[] | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);

// Fetch user data
const fetchUser = async () => {
  try {
    user.value = await fetchData<User>(
      `https://jsonplaceholder.typicode.com/users/${userId}`,
      {},
      { 
        enabled: true, 
        expiryMinutes: 30,
        cacheKey: `user-${userId}` 
      }
    );
  } catch (err) {
    error.value = 'Failed to fetch user: ' + (err as Error).message;
    console.error('Error fetching user:', err);
  }
};

// Fetch user posts
const fetchUserPosts = async () => {
  try {
    posts.value = await fetchData<Post[]>(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
      {},
      { 
        enabled: true, 
        expiryMinutes: 30,
        cacheKey: `user-posts-${userId}` 
      }
    );
  } catch (err) {
    error.value = 'Failed to fetch user posts: ' + (err as Error).message;
    console.error('Error fetching user posts:', err);
  }
};

// Combined fetch function
const fetchUserData = async () => {
  loading.value = true;
  error.value = null;
  
  await Promise.all([
    fetchUser(),
    fetchUserPosts()
  ]);
  
  loading.value = false;
};

// Fetch data on component mount
onMounted(() => {
  if (userId) {
    fetchUserData();
  } else {
    error.value = 'Invalid user ID';
  }
});

// Handle back navigation
const goBack = () => {
  router.push('/api-cache-demo');
};

// Refresh data
const refreshData = async () => {
  loading.value = true;
  
  // Clear cache for this user
  const cache = useSessionStorageCache();
  cache.removeItem(`user-${userId}`);
  cache.removeItem(`user-posts-${userId}`);
  
  await fetchUserData();
};

useHead({
  title: user.value ? `User: ${user.value.name}` : 'User Details',
  meta: [
    { name: 'description', content: user.value ? `Details for user ${user.value.name}` : 'User details page' }
  ]
});

definePageMeta({
  layout: 'default',
});
</script>

<template>
  <div class="container mx-auto p-4">
    <div class="mb-6">
      <button 
        @click="goBack"
        class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-4"
      >
        ← Back to Users
      </button>
      
      <button 
        @click="refreshData"
        :disabled="loading"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-4 disabled:opacity-50"
      >
        {{ loading ? 'Loading...' : 'Refresh Data' }}
      </button>
    </div>
    
    <div v-if="error" class="mb-4 p-3 bg-red-100 text-red-800 rounded">
      {{ error }}
    </div>
    
    <div v-if="loading" class="flex justify-center items-center h-32">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
    
    <div v-else-if="user" class="bg-white rounded-lg shadow-md p-6">
      <h1 class="text-2xl font-bold mb-6">User: {{ user.name }}</h1>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="border rounded-lg p-4">
          <h2 class="text-xl font-semibold mb-4">User Info</h2>
          
          <div class="space-y-2">
            <p><strong>Username:</strong> {{ user.username }}</p>
            <p><strong>Email:</strong> {{ user.email }}</p>
            <p><strong>Phone:</strong> {{ user.phone }}</p>
            <p><strong>Website:</strong> {{ user.website }}</p>
            <p><strong>Company:</strong> {{ user.company.name }}</p>
            <p><strong>Address:</strong> {{ user.address.suite }}, {{ user.address.street }}, {{ user.address.city }} {{ user.address.zipcode }}</p>
            <p><strong>Coordinates:</strong> {{ user.address.geo.lat }}, {{ user.address.geo.lng }}</p>
          </div>
        </div>
        
        <div class="border rounded-lg p-4">
          <h2 class="text-xl font-semibold mb-4">Posts ({{ posts?.length || 0 }})</h2>
          
          <div v-if="posts && posts.length > 0" class="space-y-3 max-h-96 overflow-y-auto">
            <div 
              v-for="post in posts" 
              :key="post.id" 
              class="border p-3 rounded hover:bg-gray-50"
            >
              <h3 class="font-semibold">{{ post.title }}</h3>
              <p class="text-sm text-gray-600 mt-1 truncate">{{ post.body }}</p>
            </div>
          </div>
          <div v-else class="text-gray-500">
            No posts available
          </div>
        </div>
      </div>
    </div>
  </div>
</template>