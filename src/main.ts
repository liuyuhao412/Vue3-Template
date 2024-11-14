import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index'
import pinia from './stores/index'
import ElementPlus from 'element-plus'
import TDesign from 'tdesign-vue-next';
import 'element-plus/dist/index.css'
import 'tdesign-vue-next/es/style/index.css';

async function start() {
    const app = createApp(App)
    app.use(pinia)
    app.use(router)
    // app.use(ElementPlus)
    // app.use(TDesign);
    app.mount('#app')
}
start()