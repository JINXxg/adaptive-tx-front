import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import RecordsView from '../views/RecordsView.vue'
import DataView from '../views/DataView.vue'
import MatchRecordsView from '../views/MatchRecordsView.vue'
import ProductShowcaseView from '../views/ProductShowcaseView.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: {
      title: '演示入口'
    }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView,
    meta: {
      requiresAuth: true,
      title: '事务执行演示'
    }
  },
  {
    path: '/match-records',
    name: 'match-records',
    component: MatchRecordsView,
    meta: {
      requiresAuth: true,
      title: '匹配记录'
    }
  },
  {
    path: '/records',
    name: 'records',
    component: RecordsView,
    meta: {
      requiresAuth: true,
      title: '执行记录'
    }
  },
  {
    path: '/data-view',
    name: 'data-view',
    component: DataView,
    meta: {
      requiresAuth: true,
      title: '基础数据'
    }
  },
  {
    path: '/product-showcase',
    name: 'product-showcase',
    component: ProductShowcaseView,
    meta: {
      requiresAuth: true,
      title: '商品展示'
    }
  },
  {
    path: '/manual',
    name: 'manual',
    component: () => import('@/views/UsageManualView.vue'),
    meta: {
      requiresAuth: true,
      title: '系统使用手册'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 110
      }
    }

    return {
      top: 0
    }
  }
})

router.beforeEach((to) => {
  const isAuthed = localStorage.getItem('tx-demo-auth') === '1'

  if (to.meta.requiresAuth && !isAuthed) {
    return '/login'
  }

  if (to.path === '/login' && isAuthed) {
    return '/dashboard'
  }

  return true
})

router.afterEach((to) => {
  document.title = `${to.meta.title || '事务演示平台'} | Adaptive TX Console`
})

export default router
