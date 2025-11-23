import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import './style.css'
import App from './App.vue'
import en from './locales/en'
import zh from './locales/zh'
import router from './router'

const i18n = createI18n({
  legacy: false,
  locale: 'zh', // default locale
  fallbackLocale: 'en',
  messages: {
    en,
    zh
  }
})

const app = createApp(App);
app.use(i18n);
app.use(router);
app.use(Antd).mount('#app');
