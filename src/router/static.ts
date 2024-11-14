import type { RouteRecordRaw } from 'vue-router'
// 前台路由和后台路由导入，这里放通用的

const staticRoutes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: '/',
        component: () => import('@/views/frontend/index.vue'),

    }
]

export default staticRoutes