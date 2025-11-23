<template>
  <section class="py-32 bg-black text-white overflow-hidden">
    <div class="max-w-[1400px] mx-auto px-6 mb-16">
      <h2 class="text-5xl md:text-7xl font-semibold mb-4">{{ t('gallery.title') }}</h2>
      <p class="text-2xl text-gray-400">{{ t('gallery.subtitle') }}</p>
    </div>
    
    <!-- Scroll Container -->
    <div class="flex overflow-x-auto space-x-6 px-6 pb-12 snap-x snap-mandatory hide-scrollbar">
       
       <!-- Spacer to align first item -->
       <div class="w-0 md:w-[max(0px,calc((100vw-1400px)/2))] flex-none"></div>

       <!-- Photo 1 -->
       <div class="flex-none w-[85vw] md:w-[600px] snap-center relative group overflow-hidden rounded-3xl">
         <img src="https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=1000" class="w-full h-[500px] md:h-[700px] object-cover transition-transform duration-700 group-hover:scale-105" />
         <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
         <div class="absolute bottom-8 left-8 bg-white/10 backdrop-blur-xl px-5 py-3 rounded-full text-sm font-medium border border-white/20">
           {{ t('gallery.caption1') }}
         </div>
       </div>

       <!-- Photo 2 -->
       <div class="flex-none w-[85vw] md:w-[600px] snap-center relative group overflow-hidden rounded-3xl">
         <img src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=1000" class="w-full h-[500px] md:h-[700px] object-cover transition-transform duration-700 group-hover:scale-105" />
         <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
         <div class="absolute bottom-8 left-8 bg-white/10 backdrop-blur-xl px-5 py-3 rounded-full text-sm font-medium border border-white/20">
           {{ t('gallery.caption2') }}
         </div>
       </div>

       <!-- Photo 3 -->
       <div class="flex-none w-[85vw] md:w-[600px] snap-center relative group overflow-hidden rounded-3xl">
         <img src="https://images.unsplash.com/photo-1495360019602-e001c2763753?q=80&w=1000" class="w-full h-[500px] md:h-[700px] object-cover transition-transform duration-700 group-hover:scale-105" />
         <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
         <div class="absolute bottom-8 left-8 bg-white/10 backdrop-blur-xl px-5 py-3 rounded-full text-sm font-medium border border-white/20">
           {{ t('gallery.caption3') }}
         </div>
       </div>

    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
