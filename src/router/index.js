import Vue from 'vue'
import VueRouter from 'vue-router'

import Layout from '@/views/layout/indexLayout.vue'
import Home from '@/views/layout/home.vue'
import Category from '@/views/layout/category.vue'
import Cart from '@/views/layout/cart.vue'
import User from '@/views/layout/user.vue'

import store from '@/store'

import Address from '@/views/pay/address.vue'

const Search = () => import('@/views/search/indexSearch.vue')
const SearchList = () => import('@/views/search/listSearch.vue')
const ProDetail = () => import('@/views/prodetail/indexProdetail.vue')
const Login = () => import('@/views/login/indexLogin.vue')
const Pay = () => import('@/views/pay/indexPay.vue')
const MyOrder = () => import('@/views/myorder/indexMyorder.vue')

Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    {
      path: '/login',
      component: Login
    },
    {
      path: '/',
      component: Layout,
      redirect: '/home',
      children: [
        { path: '/home', component: Home },
        { path: '/category', component: Category },
        { path: '/cart', component: Cart },
        { path: '/user', component: User }
      ]
    },
    {
      path: '/search',
      component: Search
    },
    {
      path: '/searchlist',
      component: SearchList
    },
    {
      path: '/prodetail/:id',
      component: ProDetail
    },
    {
      path: '/pay',
      component: Pay
    },
    {
      path: '/myorder',
      component: MyOrder
    },
    {
      path: '/address',
      component: Address
    }
  ]
})

const authUrls = ['/pay', '/myorder']

router.beforeEach((to, from, next) => {
  if (!authUrls.includes(to.path)) {
    next()
    return
  }
  const token = store.getters.token
  if (token) {
    next()
  } else {
    next('/login')
  }
})

export default router
