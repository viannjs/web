<template>
  <div class="bg-imdb-black relative">
    <!-- Poster atau Trailer -->
    <div v-if="showTrailer">
      <iframe
        :src="movie.trailer_url"
        class="w-full h-[300px]"
        frameborder="0"
        allow="autoplay; encrypted-media"
        allowfullscreen
      ></iframe>
    </div>
    <div v-else>
      <router-link :to="'/movie/' + movie.id">
        <img
          :src="movie.poster_url"
          :alt="movie.title"
          class="h-[300px] w-full object-cover"
        />
      </router-link>
    </div>

    <!-- Info -->
    <div class="p-3">
      <h3 class="line-clamp-1 text-white">{{ movie.title }}</h3>
      <p class="text-gray-400 text-sm mt-2 line-clamp-3">{{ movie.synopsis }}</p>

      <!-- Tombol Trailer -->
      <div v-if="movie.trailer_url" class="mt-3">
        <v-btn size="small" variant="text" class="w-full" @click="toggleTrailer">
          <v-icon icon="mdi-play" />
          <span>{{ showTrailer ? 'Tutup Trailer' : 'Putar Trailer' }}</span>
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { PropType } from "vue";

export default defineComponent({
  props: {
    movie: {
      type: Object as PropType<{
        id: string;
        title: string;
        synopsis: string;
        poster_url: string;
        trailer_url?: string;
      }>,
      required: true,
    },
  },
  setup() {
    const showTrailer = ref(false);
    const toggleTrailer = () => (showTrailer.value = !showTrailer.value);
    return { showTrailer, toggleTrailer };
  },
});
</script>