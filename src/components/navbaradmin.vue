<template>
  <header class="bg-gray-900">
    <nav class="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
      <!-- Logo -->
      <router-link to="/" class="-m-1.5 p-1.5">
        <img class="h-8 w-auto" src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Logo" />
      </router-link>

      <!-- Menu khusus admin -->
      <div class="hidden lg:flex lg:gap-x-12">
        <router-link to="/admin" class="text-sm font-semibold text-white">Dashboard</router-link>
        <router-link to="/admin/users" class="text-sm font-semibold text-white">User Management</router-link>
      </div>

      <!-- Profile + Dropdown -->
      <div class="hidden lg:flex lg:flex-1 lg:justify-end relative">
        <button @click="dropdownOpen = !dropdownOpen" class="flex items-center space-x-2">
          <img :src="profilePic" alt="Profile" class="h-8 w-8 rounded-full border border-white" />
        </button>

        <div v-if="dropdownOpen" class="absolute right-0 mt-10 w-40 bg-gray-800 rounded-md shadow-lg">
          <button @click="logout" class="block w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-700">
            Logout
          </button>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from './client/supabase.js'

const router = useRouter()
const dropdownOpen = ref(false)
const profilePic = ref('https://via.placeholder.com/40') // default avatar

// Ambil foto profil dari Supabase
async function getProfile() {
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('avatar_url')
      .eq('id', user.id)
      .single()
    if (profile?.avatar_url) profilePic.value = profile.avatar_url
  }
}
getProfile()

async function logout() {
  await supabase.auth.signOut()
  router.push('/login')
}
</script>