// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Login from '../components/login.vue'
import Registration from '../components/registration.vue'
import Home from '../components/Home.vue'
import AdminDashboard from '../components/admindashboard.vue'
import AuthorDashboard from '../components/authordashboard.vue'
import { supabase } from '../components/client/supabase.js'

const routes = [
  { path: '/', component: Home, meta: { showNavbar: true } },
  { path: '/login', component: Login, meta: { showNavbar: false } },
  { path: '/registration', component: Registration, meta: { showNavbar: false } },
  { path: '/admin', component: AdminDashboard, meta: { requiresAdmin: true, showNavbarAdmin: true } },
  { path: '/author', component: AuthorDashboard, meta: { requiresAuthor: true, showNavbar: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const { data: { user } } = await supabase.auth.getUser()

  // Kalau belum login dan mau masuk ke halaman protected
  if (!user && (to.meta.requiresAdmin || to.meta.requiresAuthor)) {
    return next('/login')
  }

  // Kalau sudah login, cek role sekali saja
  if (user && (to.meta.requiresAdmin || to.meta.requiresAuthor)) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (to.meta.requiresAdmin) {
      return profile?.role.includes('admin') ? next() : next('/')
    }
    if (to.meta.requiresAuthor) {
      return profile?.role.includes('author') ? next() : next('/')
    }
  }

  // Default: lanjut
  next()
})

export default router