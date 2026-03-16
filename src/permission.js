import { router, addAsyncRoutes } from "./router";
import { getToken } from "./composables/auth";
import { toast, showFullLoading, hideFullLoading } from "./composables/util";
import store from "./store";

// 全局前置守卫
let hasGetInfo = false;
router.beforeEach(async (to, from, next) => {
    const isAuthenticated = getToken();
    console.log(to, 'to');
    console.log(from, 'from');
    console.log(isAuthenticated);
    showFullLoading();
    if (to.path != '/login' && !isAuthenticated) {
        toast("请先登录", 'error')
        return next({ path: "/login" })
    }

    if (to.path == '/login' && isAuthenticated) {
        toast("请勿重复登录", 'error')
        return next({ path: from.path ? from.path : '/' })
    }
    // 如果用户登录了，自动获取用户信息，并存储在vuex当中
    let hasNewRoutes = false
    if (isAuthenticated && !hasGetInfo) {
        let { menus } = await store.dispatch("getInfo")
        hasGetInfo = true
        // 动态添加路由
        hasNewRoutes = addAsyncRoutes(menus)
    }

    let title = (to.meta.title ? to.meta.title : '') + ' - 划水鸭后台管理系统';
    document.title = title;
    // 如果用户未能验证身份，则 `next` 会被调用两次
    hasNewRoutes ? next(to.fullPath) : next()
    //next(to.fullPath)
})


// 全局后置守卫后置钩子
router.afterEach((to, from) => {
    hideFullLoading();
})