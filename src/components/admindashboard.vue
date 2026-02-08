<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold text-white mb-4">Admin Dashboard</h1>

    <!-- User Management -->
    <h2 class="text-xl text-gray-300 mb-2">User Management</h2>
    <table class="min-w-full divide-y divide-gray-700 mb-8">
      <thead>
        <tr>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Name</th>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Role</th>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id" class="divide-y divide-gray-700">
          <td class="px-4 py-2 text-sm text-gray-300">{{ user.full_name }}</td>
          <td class="px-4 py-2 text-sm text-gray-300">{{ user.role }}</td>
          <td class="px-4 py-2 text-sm text-gray-300 space-x-2">
            <button @click="editUserRole(user)" class="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-400">Edit Role</button>
            <button @click="deleteUser(user.id)" class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-400">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Film Management -->
    <h2 class="text-xl text-gray-300 mb-2">Film Management</h2>
    <button @click="showAddForm = true"
            class="mb-4 px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-400">
      + Tambah Film
    </button>

    <!-- Form tambah film -->
    <div v-if="showAddForm" class="mb-6 bg-gray-800 p-4 rounded">
      <input v-model="newFilm.title" placeholder="Judul Film" class="block w-full mb-2 px-3 py-2 rounded" />
      <textarea v-model="newFilm.synopsis" placeholder="Sinopsis" class="block w-full mb-2 px-3 py-2 rounded"></textarea>
      <input v-model="newFilm.poster_url" placeholder="Poster URL" class="block w-full mb-2 px-3 py-2 rounded" />
      <input v-model="newFilm.trailer_url" placeholder="Trailer URL (YouTube)" class="block w-full mb-2 px-3 py-2 rounded" />
      <button @click="addFilm" class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-400">Simpan</button>
      <button @click="showAddForm = false" class="ml-2 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-400">Batal</button>
    </div>

    <!-- Tabel film -->
    <table class="min-w-full divide-y divide-gray-700">
      <thead>
        <tr>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Poster</th>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Judul</th>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Sinopsis</th>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Trailer</th>
          <th class="px-4 py-2 text-left text-sm font-semibold text-white">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="film in films" :key="film.id" class="divide-y divide-gray-700">
          <td class="px-4 py-2"><img :src="film.poster_url" alt="Poster" class="h-16 w-12 object-cover rounded" /></td>
          <td class="px-4 py-2 text-sm text-gray-300">{{ film.title }}</td>
          <td class="px-4 py-2 text-sm text-gray-300">{{ film.synopsis }}</td>
          <td class="px-4 py-2 text-sm text-indigo-400">
            <a :href="film.trailer_url" target="_blank" class="underline hover:text-indigo-300">Lihat Trailer</a>
          </td>
          <td class="px-4 py-2 text-sm text-gray-300 space-x-2">
            <button @click="editFilm(film)" class="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-400">Edit</button>
            <button @click="deleteFilm(film.id)" class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-400">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from './client/supabase.js'

const users = ref([])
const films = ref([])
const showAddForm = ref(false)
const newFilm = ref({ title: '', synopsis: '', poster_url: '', trailer_url: '' })

// Ambil data user
onMounted(async () => {
  const { data: userData } = await supabase.from('profiles').select('id, full_name, role')
  users.value = userData || []

  const { data: filmData } = await supabase.from('films').select('id, title, synopsis, poster_url, trailer_url')
  films.value = filmData || []
})

// Hapus user
async function deleteUser(id) {
  await supabase.from('profiles').delete().eq('id', id)
  users.value = users.value.filter(u => u.id !== id)
}

// Edit role user
async function editUserRole(user) {
  const newRole = prompt('Masukkan role baru (misal: admin, author, user):', user.role)
  if (newRole) {
    const { error } = await supabase.from('profiles').update({ role: [newRole] }).eq('id', user.id)
    if (!error) user.role = [newRole]
  }
}

// Tambah film
async function addFilm() {
  const { data } = await supabase.from('films').insert([newFilm.value])
  if (data) {
    films.value.push(data[0])
    newFilm.value = { title: '', synopsis: '', poster_url: '', trailer_url: '' }
    showAddForm.value = false
  }
}

// Edit film
async function editFilm(film) {
  const newTitle = prompt('Judul baru:', film.title)
  const newSynopsis = prompt('Sinopsis baru:', film.synopsis)
  const newPoster = prompt('Poster URL baru:', film.poster_url)
  const newTrailer = prompt('Trailer URL baru:', film.trailer_url)

  const { error } = await supabase
    .from('films')
    .update({
      title: newTitle || film.title,
      synopsis: newSynopsis || film.synopsis,
      poster_url: newPoster || film.poster_url,
      trailer_url: newTrailer || film.trailer_url
    })
    .eq('id', film.id)

  if (!error) {
    film.title = newTitle || film.title
    film.synopsis = newSynopsis || film.synopsis
    film.poster_url = newPoster || film.poster_url
    film.trailer_url = newTrailer || film.trailer_url
  }
}

// Hapus film
async function deleteFilm(id) {
  await supabase.from('films').delete().eq('id', id)
  films.value = films.value.filter(f => f.id !== id)
}
</script>