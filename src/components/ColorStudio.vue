<template>
  <section id="design" class="py-32 bg-[#f5f5f7] overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row items-center justify-between gap-16">
        
        <!-- Text & Controls -->
        <div class="w-full lg:w-1/3 z-10">
          <h2 class="text-5xl font-semibold mb-6 text-gray-900">Finish.</h2>
          <p class="text-xl text-gray-500 mb-12">Designed to match your sofa. Until they scratch it.</p>
          
          <div class="space-y-8">
            <div class="flex space-x-4">
              <button 
                v-for="(color, index) in colors" 
                :key="index"
                @click="selectedColor = index"
                class="w-8 h-8 rounded-full border-2 transition-all duration-300 relative"
                :class="[selectedColor === index ? 'border-blue-600 scale-110' : 'border-transparent hover:scale-110']"
              >
                <div 
                  class="w-full h-full rounded-full shadow-sm border border-black/10"
                  :style="{ backgroundColor: color.hex }"
                ></div>
              </button>
            </div>
            
            <div class="transition-all duration-500">
              <h3 class="text-2xl font-semibold text-gray-900">{{ colors[selectedColor].name }}</h3>
              <p class="text-gray-500">{{ colors[selectedColor].desc }}</p>
            </div>
          </div>
        </div>

        <!-- Image Display -->
        <div class="w-full lg:w-2/3 relative aspect-square md:aspect-[4/3]">
          <transition-group name="fade">
            <img 
              v-for="(color, index) in colors" 
              :key="color.name"
              v-show="selectedColor === index"
              :src="color.image" 
              :alt="color.name"
              class="absolute inset-0 w-full h-full object-contain drop-shadow-2xl"
            />
          </transition-group>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const selectedColor = ref(0);

const colors = [
  {
    name: 'Natural Titanium (Orange)',
    hex: '#e0a060',
    desc: 'Chaotic energy. One brain cell shared among all units.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1200&auto=format&fit=crop'
  },
  {
    name: 'Space Black (Void)',
    hex: '#1a1a1a',
    desc: 'Absorbs light and food. Hard to find in the dark.',
    image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=1200&auto=format&fit=crop'
  },
  {
    name: 'Silver (Cloud)',
    hex: '#f0f0f0',
    desc: 'Elegant. Sheds visibly on black clothes.',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=1200&auto=format&fit=crop' // Actually Tabby but looks premium
  },
  {
    name: 'Gold (Calico)',
    hex: '#d4af37',
    desc: 'Exclusive edition. Lots of attitude included.',
    image: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?q=80&w=1200&auto=format&fit=crop'
  }
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
