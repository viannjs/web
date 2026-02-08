<script setup>
import HelloWorld from './components/navbar.vue'
import navbaradmin from './components/navbaradmin.vue';
import navbar from './components/navbar.vue';
</script>

<template>
  <HelloWorld v-if="$route.meta.showNavbar" />  
  <navbaradmin v-if="$route.meta.showNavbarAdmin" />
  <router-view />

</template>

<style scoped>
</style>
