import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import App from './App.vue'

import ListaUsuarios from './components/ListaUsuarios.vue'
import FormularioRegistro from './components/FormularioRegistro.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'lista',
      component: ListaUsuarios
    },
    {
      path: '/registro',
      name: 'registro',
      component: FormularioRegistro
    }
  ]
})


const app = createApp(App)
app.use(router)
app.mount('#app')