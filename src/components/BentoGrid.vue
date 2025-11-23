<template>
  <section id="features" class="py-32 bg-black text-white">
    <div class="max-w-[1400px] mx-auto px-6 md:px-12">
      
      <div class="mb-20">
        <h2 class="text-5xl md:text-7xl font-semibold tracking-tight text-gray-100 whitespace-pre-line">{{ t('features.header') }}<br/><span class="text-gray-500">{{ t('features.subheader') }}</span></h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[400px] md:auto-rows-[500px]">
        
        <!-- Card 1: Chip (Span 2 cols) -->
        <div class="col-span-1 md:col-span-2 bg-[#1d1d1f] rounded-3xl p-10 relative overflow-hidden group border border-white/10 hover:border-white/20 transition-colors">
           <div class="relative z-10 flex flex-col h-full justify-between">
             <div>
               <p class="text-gray-400 font-semibold tracking-wide text-xs mb-2 flex items-center gap-2"><Cpu :size="14"/> PROCESSOR</p>
               <h3 class="text-4xl font-semibold whitespace-pre-line">{{ t('features.chip_title') }}</h3>
             </div>
             <div class="mt-8">
               <h3 class="text-2xl font-medium text-gray-200 whitespace-pre-line">{{ t('features.chip_desc') }}</h3>
             </div>
           </div>
           <!-- Chip Graphic -->
           <div class="absolute top-1/2 right-10 -translate-y-1/2 w-48 h-48 border border-gray-600 bg-black rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-500">
             <span class="text-gray-500 font-mono text-xs absolute top-2 left-4">A17 Purr</span>
             <Cpu :size="80" class="text-gray-400" />
           </div>
        </div>

        <!-- Card 2: Night Vision (Span 1 col) -->
        <div class="bg-black rounded-3xl flex flex-col justify-between overflow-hidden relative group border border-white/10">
           <img src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=800&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" alt="Night Vision" />
           <div class="relative z-10 p-8">
             <p class="text-green-400 text-xs font-semibold mb-2 uppercase flex items-center gap-2"><Eye :size="14"/> {{ t('features.night_eyebrow') }}</p>
             <h3 class="text-3xl font-semibold whitespace-pre-line">{{ t('features.night_title') }}</h3>
           </div>
        </div>

        <!-- Card 3: Battery (Span 1 col) -->
        <div class="bg-[#f5f5f7] text-black rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group">
           <div class="z-10">
             <h3 class="text-3xl font-semibold whitespace-pre-line">{{ t('features.battery_title') }}</h3>
             <p class="text-gray-500 mt-2">{{ t('features.battery_desc') }}</p>
           </div>
           <div class="absolute bottom-8 right-8">
              <Battery :size="64" class="text-green-500 rotate-90" />
           </div>
        </div>

        <!-- Card 4: Belly (Span 2 cols) -->
        <div class="col-span-1 md:col-span-2 relative rounded-3xl overflow-hidden group">
           <img src="https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=1500&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Connectivity" />
           <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
           <div class="absolute bottom-0 left-0 p-10 text-white z-10">
             <h3 class="text-4xl font-semibold mb-2">{{ t('features.belly_title') }}</h3>
             <p class="text-xl text-gray-300">{{ t('features.belly_desc') }}</p>
             <a-button type="link" class="mt-4 text-white hover:text-blue-300 pl-0">{{ t('features.belly_link') }} ›</a-button>
           </div>
        </div>

        <!-- Card 5: Material (Span 1 col) -->
        <div class="bg-[#1d1d1f] rounded-3xl p-8 flex flex-col relative overflow-hidden border border-white/10">
           <h3 class="text-3xl font-semibold text-gray-200">{{ t('features.material_title') }}</h3>
           <p class="text-gray-400 mt-4">{{ t('features.material_desc') }}</p>
           <div class="mt-auto flex justify-center">
             <Sparkles :size="80" class="text-yellow-500 animate-pulse opacity-50" />
           </div>
        </div>

        <!-- Card 6: SOS (Span 1 col) -->
        <div class="bg-orange-600 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group hover:bg-orange-500 transition-colors">
           <div>
             <h3 class="text-3xl font-semibold text-white">{{ t('features.sos_title') }}</h3>
             <p class="text-white/80 mt-2">{{ t('features.sos_desc') }}</p>
           </div>
           <div class="flex justify-end">
             <Wifi :size="64" class="text-white/50" />
           </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { Cpu, Eye, Battery, Sparkles, Wifi } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
</script>
