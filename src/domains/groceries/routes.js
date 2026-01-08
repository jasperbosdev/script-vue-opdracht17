// import { createMemoryHistory, createRouter } from 'vue-router'

import Overview from './pages/Overview.vue'
import Create from './pages/Create.vue'
import Edit from './pages/Edit.vue'
import Order from './pages/Order.vue'

const groceriesRoutes = [
  { path: '/groceries/', component: Overview },
  { path: '/groceries/create', component: Create },
  { path: '/groceries/edit', component: Edit },
  { path: '/groceries/order', component: Order },
]

export default groceriesRoutes

// export const router = createRouter({
//   history: createMemoryHistory(),
//   routes,
// })