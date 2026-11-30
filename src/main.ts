import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'
import './regions.css'
import './world.css'

createApp(App).use(createPinia()).mount('#app')
