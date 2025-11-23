<template>
  <div class="min-h-screen bg-black font-sans antialiased selection:bg-orange-500 selection:text-white">
    <NavBar />
    
    <router-view />

    <Footer />
  </div>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue';
import Footer from './components/Footer.vue';
</script>
