<template>
  <div class="w-full bg-black py-10">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-yellow-500 text-2xl font-bold mb-6 flex items-center gap-2">
        <span class="bg-yellow-500 text-black px-2 py-0.5 rounded text-lg">IMDb</span>
        Featured Trailers
      </h2>

      <v-carousel
        height="500"
        hide-delimiters
        show-arrows="hover"
        cycle
        class="rounded-lg overflow-hidden border border-gray-800 shadow-2xl"
      >
        <v-carousel-item v-for="film in films" :key="film.id">
          <div class="relative w-full h-full flex items-end">
            
            <div class="absolute inset-0 z-0">
              <iframe
                :src="formatYoutubeUrl(film.trailer_url)"
                class="w-full h-full object-cover scale-[1.3]" 
                frameborder="0"
                allow="autoplay; encrypted-media"
              ></iframe>
              <div class="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
              <div class="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent"></div>
            </div>

            <div class="relative z-10 flex flex-row items-end p-8 gap-6 w-full">
              <div class="w-44 flex-shrink-0 hidden md:block">
                <v-img
                  :src="film.poster_url"
                  :aspect-ratio="2/3"
                  cover
                  class="rounded-md shadow-2xl border border-gray-700"
                ></v-img>
              </div>

              <div class="flex-1 text-white pb-2">
                <div class="flex items-center gap-3 mb-2">
                   <v-icon color="white" size="48">mdi-play-circle-outline</v-icon>
                   <div>
                     <h3 class="text-3xl font-bold tracking-tight leading-none">{{ film.title }}</h3>
                     <p class="text-gray-400 text-lg mt-1">Watch the Trailer</p>
                   </div>
                </div>
                <p class="text-gray-300 max-w-2xl line-clamp-2 text-base font-light">
                  {{ film.synopsis }}
                </p>
              </div>
            </div>

          </div>
        </v-carousel-item>
      </v-carousel>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import { supabase } from "./client/supabase"

const films = ref<any[]>([])

const formatYoutubeUrl = (url: string) => {
  if (!url) return ""
  // Support format: youtube.com/watch?v=ID atau youtu.be/ID
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  const videoId = (match && match[2].length == 11) ? match[2] : null;
  
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&modestbranding=1&showinfo=0`;
}

onMounted(async () => {
  const { data, error } = await supabase
    .from("films")
    .select("id, title, synopsis, poster_url, trailer_url")
  if (!error) films.value = data || []
})
</script>

<style scoped>
/* Trick untuk memotong teks sinopsis berlebih */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Memperhalus transisi slide */
:deep(.v-window__container) {
  transition: 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>