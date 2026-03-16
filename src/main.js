import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'
import App from './App.vue'
import { router } from './router' // 引入路由配置
import store from './store'
import { } from './permission'

const app = createApp(App)
app.use(store)
app.use(router) // 挂载路由插件
app.use(ElementPlus)
import 'virtual:windi.css'
import './permission'
import "nprogress/nprogress.css"
import permission from '~/directives/permission.js'
app.use(permission)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.mount('#app')
