import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import router from './router'
import 'ant-design-vue/dist/reset.css';
import * as Icons from '@ant-design/icons-vue'
import App from './App.vue'
const app = createApp(App)

app.use(createPinia())
app.use(router)

Object.keys(Icons).forEach(key => {
  app.component(key, Icons[key as keyof typeof Icons])
})

app.mount('#app')
