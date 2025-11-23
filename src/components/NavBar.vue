<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
    <div class="max-w-[980px] mx-auto px-4">
      <div class="flex justify-between items-center h-12 text-xs font-medium text-gray-400">
        <!-- Logo -->
        <a href="#" class="hover:text-white transition-colors flex items-center gap-1 group">
          <Cat :size="16" class="text-white group-hover:scale-110 transition-transform" />
          <span class="text-white text-[15px] font-semibold tracking-tight ml-1">iCat</span>
        </a>
        
        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-10 items-center">
          <a href="#overview" class="hover:text-white transition-colors cursor-pointer">{{ t('nav.overview') }}</a>
          <a href="#features" class="hover:text-white transition-colors cursor-pointer">{{ t('nav.features') }}</a>
          <a href="#design" class="hover:text-white transition-colors cursor-pointer">{{ t('nav.design') }}</a>
          <a href="#specs" class="hover:text-white transition-colors cursor-pointer">{{ t('nav.specs') }}</a>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-5">
          <button @click="toggleLang" class="text-xs font-medium hover:text-white transition-colors">
            {{ locale === 'zh' ? 'En' : '中' }}
          </button>
          <a href="#" class="hover:text-white transition-colors"><Search :size="14" /></a>
          <a href="#" class="hover:text-white transition-colors"><ShoppingBag :size="14" /></a>
          <button class="bg-white text-black hover:bg-gray-200 text-xs px-3 py-1 rounded-full font-medium transition-colors">
            {{ t('nav.buy') }}
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { Cat, Search, ShoppingBag } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();

const toggleLang = () => {
  locale.value = locale.value === 'zh' ? 'en' : 'zh';
};
</script>
