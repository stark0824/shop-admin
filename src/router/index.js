import { createRouter, createWebHashHistory } from 'vue-router'
import Admin from '~/layout/admin.vue'
import Index from '~/pages/index.vue'
import Login from '~/pages/login.vue'
import NotFound from '~/pages/404.vue'
import GoodsList from '~/pages/goods/list.vue'
import Category from '~/pages/category/list.vue'
import User from '~/pages/user/list.vue'
import Order from '~/pages/order/list.vue'
import Images from '~/pages/image/list.vue'
import Notice from '~/pages/notice/list.vue'
import Setting from '~/pages/setting/base.vue'
import Coupon from '~/pages/coupon/list.vue'
import Manager from '~/pages/manager/list.vue'
import Access from '~/pages/access/list.vue'
import Role from '~/pages/role/list.vue'
import Skus from '~/pages/skus/list.vue'
import Level from '~/pages/level/list.vue'
import Buy from '~/pages/setting/buy.vue'
import Ship from '~/pages/setting/ship.vue'
import Department from '~/pages/department/list.vue'


const routes = [
  {
    path: '/', // 路由路径
    component: Admin, // 路由组件
    name: 'admin',
    meta: {
      title: '划水鸭'
    }, // 元信息
  },
  {
    path: '/login', // 路由路径
    component: Login, // 路由组件
    meta: {
      title: '登录页'
    } // 元信息
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound
  }
]

// 2 动态定义路由
const asyncRoutes = [{
  path: '/', // 默认子路由
  name: '/',
  component: Index, // 组件
  meta: {
    title: '后台首页'
  } // 元信息
},
{
  path: '/goods/list', // 默认子路由
  name: '/goods/list',
  component: GoodsList, // 组件
  meta: {
    title: '商品管理'
  } // 元信息
},
{
  path: '/category/list', // 默认子路由
  name: '/category/list',
  component: Category, // 组件
  meta: {
    title: '分类管理'
  } // 元信息
},
{
  path: '/user/list', // 默认子路由
  name: '/user/list',
  component: User, // 组件
  meta: {
    title: '用户列表'
  } // 元信息
},
{
  path: '/order/list', // 默认子路由
  name: '/order/list',
  component: Order, // 组件
  meta: {
    title: '订单列表'
  } // 元信息
},
{
  path: '/image/list', // 默认子路由
  name: '/image/list',
  component: Images, // 组件
  meta: {
    title: '图库列表'
  } // 元信息
},
{
  path: '/notice/list', // 默认子路由
  name: '/notice/list',
  component: Notice, // 组件
  meta: {
    title: '公告'
  } // 元信息
},
{
  path: '/setting/base', // 默认子路由
  name: '/setting/base',
  component: Setting, // 组件
  meta: {
    title: '配置'
  } // 元信息
},
{
  path: '/coupon/list', // 默认子路由
  name: '/coupon/list',
  component: Coupon, // 组件
  meta: {
    title: '优惠券'
  } // 元信息
},{
  path: '/manager/list', // 默认子路由
  name: '/manager/list',
  component: Manager, // 组件
  meta: {
    title: '管理员列表'
  } // 元信息
},
{
  path: '/access/list', // 默认子路由
  name: '/access/list',
  component: Access, // 组件
  meta: {
    title: '菜单权限'
  } // 元信息
},
{
  path: '/role/list', // 默认子路由
  name: '/role/list',
  component: Role, // 组件
  meta: {
    title: '角色管理'
  } // 元信息
},
{
  path: '/skus/list', // 默认子路由
  name: '/skus/list',
  component: Skus, // 组件
  meta: {
    title: '规格管理'
  } // 元信息
},
{
  path: '/level/list', // 默认子路由
  name: '/level/list',
  component: Level, // 组件
  meta: {
    title: '会员管理'
  } // 元信息
},
{
  path: '/order/list', // 默认子路由
  name: '/order/list',
  component: Order, // 组件
  meta: {
    title: '订单管理'
  } // 元信息
},
{
  path: '/setting/buy', // 默认子路由
  name: '/setting/buy',
  component: Buy, // 组件
  meta: {
    title: '交易管理'
  } // 元信息
},
{
  path: '/setting/ship', // 默认子路由
  name: '/setting/ship',
  component: Ship, // 组件
  meta: {
    title: '物流管理'
  } // 元信息
},
{
  path: '/department/list', // 默认子路由
  name: '/department/list',
  component: Department, // 组件
  meta: {
    title: '部门管理'
  } // 元信息
},
]

// 2. 创建路由实例
export const router = createRouter({
  //history: createWebHistory(import.meta.env.BASE_URL), // 路由模式：history模式（推荐）
  // 如果需要hash模式（URL带#），替换为：createWebHashHistory()
  history: createWebHashHistory(),
  routes // 传入路由规则
})

// 3. 动态添加路由方法
export function addAsyncRoutes(menus) {
    // 是否有新的路由
  let hasNewRoutes = false
  const findAndAddRouteByMenus = (arr) => {
    arr.forEach(e => {
      let item = asyncRoutes.find(r => r.path === e.frontpath)
      if (item && !router.hasRoute(item.path)) {
        router.addRoute('admin', item)
        hasNewRoutes = true
      }

      if (e.child && e.child.length > 0) {
        findAndAddRouteByMenus(e.child)
      }
    })
  }

  findAndAddRouteByMenus(menus)

  console.log(router.getRoutes())
  return hasNewRoutes
}