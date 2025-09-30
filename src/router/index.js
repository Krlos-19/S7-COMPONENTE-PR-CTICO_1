import { createRouter, createWebHistory } from 'vue-router'
import ListaUsuarios from '../views/ListaUsuarios.vue'
import FormularioRegistro from '../views/FormularioRegistro.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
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

export default router