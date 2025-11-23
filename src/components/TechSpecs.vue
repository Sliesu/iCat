<template>
  <section id="specs" class="py-32 bg-white text-black">
    <div class="max-w-6xl mx-auto px-6">
      <h2 class="text-5xl md:text-6xl font-semibold mb-20 text-center">Compare Models</h2>
      
      <!-- Sticky Header for Desktop -->
      <div class="hidden md:grid grid-cols-3 gap-8 sticky top-12 bg-white/90 backdrop-blur-lg z-30 py-6 border-b border-gray-100">
        <div class="col-span-1"></div>
        <div class="col-span-1 text-center">
          <h3 class="text-2xl font-semibold">iCat Ultra</h3>
          <p class="text-gray-500 text-sm mt-1">The ultimate.</p>
        </div>
        <div class="col-span-1 text-center">
          <h3 class="text-2xl font-semibold text-gray-500">iCat SE</h3>
          <p class="text-gray-500 text-sm mt-1">The essential.</p>
        </div>
      </div>

      <!-- Comparison Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-lg">
        
        <!-- Feature Rows -->
        <div v-for="(row, index) in specs" :key="index" class="contents group">
          
          <!-- Label -->
          <div class="col-span-1 py-8 border-b border-gray-100 font-semibold text-gray-900 flex items-center">
            {{ row.label }}
          </div>
          
          <!-- Ultra Value -->
          <div class="col-span-1 py-8 border-b border-gray-100 text-center flex flex-col items-center justify-center bg-gray-50/50 md:bg-transparent">
             <component :is="row.icon" v-if="row.icon" class="w-8 h-8 mb-2 text-gray-900" />
             <span class="font-semibold text-xl">{{ row.ultra }}</span>
             <span class="text-sm text-gray-500 mt-1" v-if="row.ultraDesc">{{ row.ultraDesc }}</span>
          </div>
          
          <!-- SE Value -->
          <div class="col-span-1 py-8 border-b border-gray-100 text-center flex flex-col items-center justify-center">
             <span class="font-medium text-xl text-gray-600">{{ row.se }}</span>
             <span class="text-sm text-gray-500 mt-1" v-if="row.seDesc">{{ row.seDesc }}</span>
          </div>
        </div>

      </div>
      
      <!-- Call to Action Footer -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div class="col-span-1"></div>
        <div class="col-span-1 text-center">
           <button class="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors">Buy Ultra</button>
        </div>
        <div class="col-span-1 text-center">
           <button class="bg-[#f5f5f7] text-black px-8 py-3 rounded-full hover:bg-gray-200 transition-colors">Buy SE</button>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { Cpu, Zap, Wifi, Battery, Volume2 } from 'lucide-vue-next';

const specs = [
  { label: 'Brain Power', ultra: '1 Brain Cell', ultraDesc: '(Shared via Cloud)', se: 'Standard Brain', seDesc: '(Works offline)', icon: Cpu },
  { label: 'Zoomies Speed', ultra: 'Mach 2', ultraDesc: 'at 3:00 AM', se: 'Fast', seDesc: 'when food opens', icon: Zap },
  { label: 'Connection', ultra: 'Telepathic', ultraDesc: 'food detection', se: 'Line of Sight', seDesc: '', icon: Wifi },
  { label: 'Battery Life', ultra: '20 Hours', ultraDesc: 'Napping time', se: '16 Hours', seDesc: 'Napping time', icon: Battery },
  { label: 'Vocal Range', ultra: 'Dolby Atmeows', ultraDesc: 'Spatial Audio', se: 'Stereo Meow', seDesc: '', icon: Volume2 },
];
</script>
