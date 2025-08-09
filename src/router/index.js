import { createRouter, createWebHistory } from 'vue-router'

const routes = [
	{
		path: '/',
		name: 'home',
		component: () => import('@/views/HomeView.vue')
	},
	{
		path: '/pages',
		name: 'pages',
		component: () => import('@/views/PagesView.vue')
	},
	{
		path: '/portfolio',
		name: 'portfolio',
		component: () => import('@/views/PortfolioView.vue')
	},
	{
		path: '/blog',
		name: 'blog',
		component: () => import('@/views/BlogView.vue')
	},
	{
		path: '/shop',
		name: 'shop',
		component: () => import('@/views/ShopView.vue')
	}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router