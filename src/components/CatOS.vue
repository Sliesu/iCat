<template>
  <section class="py-32 bg-black text-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
      
      <!-- Text -->
      <div class="w-full md:w-1/2 z-10">
        <h3 class="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 font-semibold text-2xl mb-4">{{ t('os.eyebrow') }}</h3>
        <h2 class="text-5xl md:text-7xl font-semibold mb-6 whitespace-pre-line">{{ t('os.title') }}</h2>
        <p class="text-xl text-gray-400 leading-relaxed max-w-md">{{ t('os.desc') }}</p>
      </div>

      <!-- UI Mockup -->
      <div class="w-full md:w-1/2 relative perspective-1000">
        <!-- Screen Container -->
        <div class="relative bg-[#2c2c2e] rounded-[3rem] p-6 border-[8px] border-[#1d1d1f] shadow-2xl transform rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-0 transition-transform duration-700 ease-out cursor-pointer group">
          <!-- Notch/Island -->
          <div class="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-black rounded-full z-20"></div>
          
          <!-- Wallpaper -->
          <div class="absolute inset-0 rounded-[2.5rem] overflow-hidden opacity-60">
             <img src="https://images.unsplash.com/photo-1511044568932-338cba0fb803?q=80&w=800" class="w-full h-full object-cover blur-sm scale-110 group-hover:scale-100 transition-transform duration-700" />
          </div>

          <!-- Grid of Widgets -->
          <div class="relative z-10 grid grid-cols-2 gap-4 pt-12">
             
             <!-- Widget 1: Sleep -->
             <div class="bg-black/40 backdrop-blur-md p-5 rounded-3xl flex flex-col justify-between aspect-square border border-white/10">
                <div class="flex items-center gap-2 text-blue-400 font-medium text-sm"><Moon :size="16"/> {{ t('os.widget_sleep') }}</div>
                <div class="text-4xl font-bold text-white">{{ t('os.widget_sleep_val') }}</div>
                <div class="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div class="w-[95%] h-full bg-blue-500 rounded-full"></div>
                </div>
             </div>

             <!-- Widget 2: Food -->
             <div class="bg-black/40 backdrop-blur-md p-5 rounded-3xl flex flex-col justify-between aspect-square border border-white/10">
                <div class="flex items-center gap-2 text-red-400 font-medium text-sm"><Utensils :size="16"/> {{ t('os.widget_food') }}</div>
                <div class="text-2xl font-bold text-red-500 uppercase leading-tight">{{ t('os.widget_food_val') }}</div>
                <AlertTriangle :size="32" class="text-red-500 self-end animate-bounce" />
             </div>

             <!-- Widget 3: Zoomies (Wide) -->
             <div class="col-span-2 bg-black/40 backdrop-blur-md p-5 rounded-3xl flex items-center justify-between border border-white/10">
                <div>
                   <div class="flex items-center gap-2 text-green-400 font-medium text-sm mb-1"><Zap :size="16"/> {{ t('os.widget_zoomies') }}</div>
                   <div class="text-4xl font-mono tracking-wider">{{ t('os.widget_zoomies_val') }}</div>
                </div>
                <div class="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Zap :size="24" class="text-green-500" />
                </div>
             </div>

          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { Moon, Utensils, AlertTriangle, Zap } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
</script>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}
.rotate-y-\[-10deg\] {
  transform: rotateY(-10deg) rotateX(5deg);
}
</style>
