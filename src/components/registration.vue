<template>
  <div class="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-sm">
      <img
        class="mx-auto h-10 w-auto"
        src="https://th.bing.com/th/id/OIP.lp8KxtDrHwP38twO9su6cgAAAA?w=212&h=142&c=7&r=0&o=7&pid=1.7&rm=3"
        alt="Your Company"
      />
      <h2 class="mt-10 text-center text-2xl font-bold tracking-tight text-white">
        Create your account
      </h2>
    </div>

    <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
      <form class="space-y-6" @submit.prevent="createAccount">
        <!-- Name -->
        <div>
          <label for="name" class="block text-sm font-medium text-gray-100">Full Name</label>
          <div class="mt-2">
            <input v-model="name" type="text" id="name" required
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white
                     outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500
                     focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm" />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-100">Email address</label>
          <div class="mt-2">
            <input v-model="email" type="email" id="email" required
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white
                     outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500
                     focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm" />
          </div>
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-100">Password</label>
          <div class="mt-2">
            <input v-model="password" type="password" id="password" required
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white
                     outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500
                     focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm" />
          </div>
        </div>

        <!-- Confirm Password -->
        <div>
          <label for="confirm-password" class="block text-sm font-medium text-gray-100">Confirm Password</label>
          <div class="mt-2">
            <input v-model="confirmPassword" type="password" id="confirm-password" required
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white
                     outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500
                     focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm" />
          </div>
        </div>

        <!-- Submit -->
        <div>
          <button type="submit" :disabled="loading"
            class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5
                   text-sm font-semibold text-white hover:bg-indigo-400
                   focus-visible:outline-2 focus-visible:outline-offset-2
                   focus-visible:outline-indigo-500">
            {{ loading ? 'Registering...' : 'Register' }}
          </button>
        </div>
      </form>

      <!-- Feedback -->
      <p v-if="message" class="mt-4 text-center text-sm text-red-400">{{ message }}</p>

      <p class="mt-10 text-center text-sm text-gray-400">
        Already have an account?
        <router-link to="/login" class="font-semibold text-indigo-400 hover:text-indigo-300">
          Sign in
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from './client/supabase.js'

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const message = ref('')

async function createAccount() {
  if (password.value !== confirmPassword.value) {
    message.value = 'Password tidak sama!'
    return
  }

  loading.value = true
  message.value = ''

  try {
 const { data, error } = await supabase.auth.signUp({
  email: email.value,
  password: password.value,
})

if (error) {
  message.value = error.message
} else if (data?.user) {
  const { error: profileError } = await supabase
    .from('profiles')
    .insert({
      id: data.user.id,
      full_name: name.value,
      role: ['user']   
    })

  if (profileError) {
    message.value = profileError.message
  } else {
    message.value = 'Registrasi berhasil! Silakan cek email untuk verifikasi.'
  }
}
else {
      message.value = 'Signup gagal: user tidak terbentuk.'
    }
  } catch (err) {
    console.error('Unexpected error:', err)
    message.value = 'Terjadi error tak terduga.'
  } finally {
    loading.value = false
  }
}

</script>