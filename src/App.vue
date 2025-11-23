<template>
  <div class="min-h-screen bg-black font-sans antialiased selection:bg-orange-500 selection:text-white">
    <NavBar />
    
    <main>
      <HeroSection />
      <DesignSection />
      <ColorStudio />
      <BentoGrid />
      <TechSpecs />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue';
import HeroSection from './components/HeroSection.vue';
import DesignSection from './components/DesignSection.vue';
import ColorStudio from './components/ColorStudio.vue';
import BentoGrid from './components/BentoGrid.vue';
import TechSpecs from './components/TechSpecs.vue';
import Footer from './components/Footer.vue';
</script>
