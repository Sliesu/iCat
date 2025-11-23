<template>
  <section id="overview" class="relative h-screen w-full bg-black overflow-hidden flex flex-col items-center justify-start pt-32 text-center">
    
    <!-- Content -->
    <div class="relative z-20 px-4 w-full max-w-[1200px] mx-auto flex flex-col items-center">
      
      <span class="text-amber-500 font-medium text-lg mb-4 opacity-0 animate-fade-in-up">{{ t('hero.new') }}</span>
      
      <h1 class="text-6xl md:text-8xl font-semibold tracking-tighter text-white mb-2 opacity-0 animate-fade-in-delay-1">
        iCat <span class="text-gray-400">{{ t('hero.title_suffix') }}</span>
      </h1>

      <p class="text-2xl md:text-3xl font-medium text-gray-400 mb-8 opacity-0 animate-fade-in-delay-2 tracking-tight">
        {{ t('hero.subtitle') }}
      </p>

      <div class="flex items-center gap-6 mb-12 opacity-0 animate-fade-in-delay-3">
        <button class="bg-[#0071e3] hover:bg-[#0077ed] text-white px-6 py-2 rounded-full font-normal transition-all">
          {{ t('hero.buy') }}
        </button>
        <button class="text-[#2997ff] hover:underline flex items-center gap-1">
          {{ t('hero.learn_more') }} <span class="text-xs">›</span>
        </button>
      </div>

    </div>

    <!-- Image Container with Fade Mask -->
    <div class="absolute bottom-0 left-0 right-0 h-[70vh] z-10 w-full flex justify-center pointer-events-none">
        <!-- Background Glow behind the cat -->
        <div class="absolute bottom-0 w-[800px] h-[600px] bg-amber-900/20 opacity-50 blur-[120px]"></div>
        
        <img 
           src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1400&auto=format&fit=crop" 
           alt="iCat Ultra" 
           class="h-full w-auto object-contain mask-radial opacity-0 animate-fade-in-image"
         />
    </div>
  </section>
</template>

<style scoped>
.mask-radial {
  -webkit-mask-image: linear-gradient(to bottom, black 0%, black 50%, transparent 100%);
  mask-image: linear-gradient(to bottom, black 0%, black 50%, transparent 100%);
}

/* Animations */
.animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
.animate-fade-in-delay-1 { animation: fadeInUp 1s ease-out 0.1s forwards; }
.animate-fade-in-delay-2 { animation: fadeInUp 1s ease-out 0.2s forwards; }
.animate-fade-in-delay-3 { animation: fadeInUp 1s ease-out 0.3s forwards; }
.animate-fade-in-image { animation: fadeIn 1.5s ease-out 0.5s forwards; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; transform: scale(1.02); }
  to { opacity: 1; transform: scale(1); }
}
</style>

<script setup>
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
</script>
