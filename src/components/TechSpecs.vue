<template>
  <section id="specs" class="py-32 bg-white text-black">
    <div class="max-w-6xl mx-auto px-6">
      <h2 class="text-5xl md:text-6xl font-semibold mb-20 text-center">{{ t('specs.header') }}</h2>
      
      <!-- Sticky Header for Desktop -->
      <div class="hidden md:grid grid-cols-3 gap-8 sticky top-12 bg-white/90 backdrop-blur-lg z-30 py-6 border-b border-gray-100">
        <div class="col-span-1"></div>
        <div class="col-span-1 text-center">
          <h3 class="text-2xl font-semibold">iCat Ultra</h3>
          <p class="text-gray-500 text-sm mt-1">{{ t('specs.ultra_slogan') }}</p>
        </div>
        <div class="col-span-1 text-center">
          <h3 class="text-2xl font-semibold text-gray-500">iCat SE</h3>
          <p class="text-gray-500 text-sm mt-1">{{ t('specs.se_slogan') }}</p>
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
           <button class="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors">{{ t('specs.buy_ultra') }}</button>
        </div>
        <div class="col-span-1 text-center">
           <button class="bg-[#f5f5f7] text-black px-8 py-3 rounded-full hover:bg-gray-200 transition-colors">{{ t('specs.buy_se') }}</button>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { Cpu, Zap, Wifi, Battery, Volume2 } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';

const { t } = useI18n();

const specs = computed(() => [
  { label: t('specs.row_brain'), ultra: t('specs.val_brain_ultra'), ultraDesc: t('specs.val_brain_ultra_desc'), se: t('specs.val_brain_se'), seDesc: t('specs.val_brain_se_desc'), icon: Cpu },
  { label: t('specs.row_speed'), ultra: t('specs.val_speed_ultra'), ultraDesc: t('specs.val_speed_ultra_desc'), se: t('specs.val_speed_se'), seDesc: t('specs.val_speed_se_desc'), icon: Zap },
  { label: t('specs.row_conn'), ultra: t('specs.val_conn_ultra'), ultraDesc: t('specs.val_conn_ultra_desc'), se: t('specs.val_conn_se'), seDesc: '', icon: Wifi },
  { label: t('specs.row_battery'), ultra: t('specs.val_battery_ultra'), ultraDesc: t('specs.val_battery_ultra_desc'), se: t('specs.val_battery_se'), seDesc: t('specs.val_battery_se_desc'), icon: Battery },
  { label: t('specs.row_vocal'), ultra: t('specs.val_vocal_ultra'), ultraDesc: t('specs.val_vocal_ultra_desc'), se: t('specs.val_vocal_se'), seDesc: '', icon: Volume2 },
]);
</script>
