<template>
  <footer class="bg-[#f5f5f7] text-xs text-gray-500 py-12 border-t border-gray-200">
    <div class="max-w-[980px] mx-auto px-4">
      
      <!-- Sitemap Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        
        <!-- Shop -->
        <div>
          <h3 class="font-semibold text-gray-900 mb-2">{{ t('footer.sitemap.shop') }}</h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in tm('footer.sitemap.shop_items')" :key="index">
              <a href="#" class="hover:underline">{{ item }}</a>
            </li>
          </ul>
        </div>

        <!-- Account -->
        <div>
           <h3 class="font-semibold text-gray-900 mb-2">{{ t('footer.sitemap.account') }}</h3>
           <ul class="space-y-2">
            <li v-for="(item, index) in tm('footer.sitemap.account_items')" :key="index">
              <a href="#" class="hover:underline">{{ item }}</a>
            </li>
           </ul>
        </div>

        <!-- Entertainment -->
        <div>
           <h3 class="font-semibold text-gray-900 mb-2">{{ t('footer.sitemap.entertainment') }}</h3>
           <ul class="space-y-2">
            <li v-for="(item, index) in tm('footer.sitemap.entertainment_items')" :key="index">
              <a href="#" class="hover:underline">{{ item }}</a>
            </li>
           </ul>
        </div>

        <!-- Values -->
        <div>
           <h3 class="font-semibold text-gray-900 mb-2">{{ t('footer.sitemap.values') }}</h3>
           <ul class="space-y-2">
            <li v-for="(item, index) in tm('footer.sitemap.values_items')" :key="index">
              <a href="#" class="hover:underline">{{ item }}</a>
            </li>
           </ul>
        </div>

      </div>

      <div class="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div class="flex-1">{{ t('footer.copyright') }}</div>
        <div class="flex flex-wrap gap-4">
          <a href="#" class="hover:underline text-gray-600">{{ t('footer.privacy') }}</a>
          <span class="text-gray-300">|</span>
          <a href="#" class="hover:underline text-gray-600">{{ t('footer.terms') }}</a>
          <span class="text-gray-300">|</span>
          <a href="#" class="hover:underline text-gray-600">{{ t('footer.sales') }}</a>
          <span class="text-gray-300">|</span>
          <a href="#" class="hover:underline text-gray-600">{{ t('footer.legal') }}</a>
        </div>
      </div>
      
      <div class="mt-4 text-[10px] text-gray-400">
        More ways to shop: <a href="#" class="text-blue-600 hover:underline">Find a Cat Store</a> near you. Or call 1-800-MY-CAT.
      </div>

    </div>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
const { t, tm } = useI18n();
</script>
