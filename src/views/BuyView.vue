<template>
  <div class="min-h-screen bg-white pt-20 pb-32">
    <div class="max-w-[1200px] mx-auto px-6">
      
      <div class="flex flex-col md:flex-row gap-12 items-start">
        
        <!-- Left: Sticky Image Gallery -->
        <div class="hidden md:block w-1/2 sticky top-24">
          <transition name="fade" mode="out-in">
            <img 
              :key="currentImage"
              :src="currentImage" 
              class="w-full rounded-[3rem] shadow-2xl object-cover aspect-[4/5]"
            />
          </transition>
        </div>

        <!-- Right: Selection Area -->
        <div class="w-full md:w-1/2 space-y-12 pt-8">
          
          <!-- Header -->
          <div>
            <h2 class="text-orange-600 font-semibold text-sm mb-2">New</h2>
            <h1 class="text-4xl md:text-5xl font-semibold mb-6">Buy iCat Ultra</h1>
            <p class="text-xl text-gray-500">Get $40-$650 off when you trade in an old dog.</p>
          </div>

          <!-- Model Selection -->
          <div class="space-y-4">
             <h3 class="text-xl font-semibold">Model. <span class="text-gray-500">Which one fits your lifestyle?</span></h3>
             
             <div 
               class="border rounded-2xl p-6 cursor-pointer hover:border-gray-400 transition-all flex justify-between items-center"
               :class="selectedModel === 'ultra' ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-300'"
               @click="selectedModel = 'ultra'"
             >
                <div>
                  <div class="font-semibold text-lg">iCat Ultra</div>
                  <div class="text-sm text-gray-500 mt-1">6.7-inch display</div>
                </div>
                <div class="text-sm">From $1299</div>
             </div>

             <div 
               class="border rounded-2xl p-6 cursor-pointer hover:border-gray-400 transition-all flex justify-between items-center"
               :class="selectedModel === 'se' ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-300'"
               @click="selectedModel = 'se'"
             >
                <div>
                  <div class="font-semibold text-lg">iCat SE</div>
                  <div class="text-sm text-gray-500 mt-1">Compact size</div>
                </div>
                <div class="text-sm">From $499</div>
             </div>
          </div>

          <!-- Finish Selection -->
          <div class="space-y-4">
            <h3 class="text-xl font-semibold">Finish. <span class="text-gray-500">Pick your favorite.</span></h3>
            <div class="grid grid-cols-2 gap-4">
              <div 
                v-for="color in colors" 
                :key="color.id"
                class="border rounded-xl p-4 cursor-pointer flex flex-col items-center gap-3 hover:bg-gray-50"
                :class="selectedColor === color.id ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-300'"
                @click="selectedColor = color.id"
              >
                <div class="w-8 h-8 rounded-full shadow-sm border border-black/10" :style="{ backgroundColor: color.hex }"></div>
                <span class="text-sm font-medium">{{ color.name }}</span>
              </div>
            </div>
          </div>

          <!-- Brain Capacity -->
          <div class="space-y-4">
            <h3 class="text-xl font-semibold">Brain Capacity. <span class="text-gray-500">How much chaos?</span></h3>
            
            <div 
               class="border rounded-2xl p-6 cursor-pointer hover:border-gray-400 transition-all flex justify-between items-center"
               :class="selectedStorage === '1' ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-300'"
               @click="selectedStorage = '1'"
             >
                <div class="font-semibold">1 Brain Cell</div>
                <div class="text-sm text-gray-500">Base</div>
             </div>

             <div 
               class="border rounded-2xl p-6 cursor-pointer hover:border-gray-400 transition-all flex justify-between items-center"
               :class="selectedStorage === '2' ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-300'"
               @click="selectedStorage = '2'"
             >
                <div class="font-semibold">2 Brain Cells</div>
                <div class="text-sm text-gray-500">+$200</div>
             </div>
          </div>

          <!-- Total Price Footer -->
          <div class="bg-gray-50 rounded-2xl p-8 mt-12">
             <h3 class="text-3xl font-semibold mb-2">${{ totalPrice }}</h3>
             <p class="text-gray-500 text-sm mb-6">Total price including chaos tax.</p>
             <button class="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors text-lg">
               Add to Bag
             </button>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const selectedModel = ref('ultra');
const selectedColor = ref('orange');
const selectedStorage = ref('1');

const colors = [
  { id: 'orange', name: 'Natural Titanium', hex: '#e0a060', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800' },
  { id: 'black', name: 'Space Black', hex: '#1a1a1a', img: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=800' },
  { id: 'white', name: 'Silver', hex: '#f0f0f0', img: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=800' },
  { id: 'gold', name: 'Gold', hex: '#d4af37', img: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?q=80&w=800' },
];

const currentImage = computed(() => {
  return colors.find(c => c.id === selectedColor.value)?.img;
});

const totalPrice = computed(() => {
  let base = selectedModel.value === 'ultra' ? 1299 : 499;
  if (selectedStorage.value === '2') base += 200;
  return base;
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
