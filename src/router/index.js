import { createRouter, createWebHistory } from "vue-router"
import Login from "../components/views/Login.vue"
import Register from "../components/views/Register.vue"

const routes = [
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/dashboard", component: () => import("../components/views/Dashboard.vue") },
  { path: "/", redirect: "/login" }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
