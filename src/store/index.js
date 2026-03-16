import { createStore } from 'vuex'
import { getAdminInfo, login } from "../api/manager";
import { setToken,removeToken } from "~/composables/auth";

// 创建一个新的 store 实例
const store = createStore({
    state() {
        return {
            user: {}, //用户信息
            asideWidth: "250px",

            menus: [], // 菜单数据
            ruleNames: [] // 权限菜单
        }
    },
    mutations: {
        SET_USERINFO(state, user) {
            state.user = user
        },
        // 设置侧边栏宽度
        SET_ASIDEWIDTH(state) {
            state.asideWidth = state.asideWidth == "250px" ? "64px" : "250px"
        },
        // 设置菜单数据
        SET_MENUS(state, menus) {
            state.menus = menus
        },
        // 设置权限菜单
        SET_RULENAMES(state, ruleNames) {
            state.ruleNames = ruleNames
        }
    },
    actions: {
        login({ commit }, { username,password }) {
           return new Promise((resolve, reject) => {
               login(username,password).then(res => {
                   console.log(res);
                   setToken(res.token);
                   resolve(res)
               }).catch(error => reject(error))
           })
        },
        // 获取当前用户信息
        getInfo({ commit }) {
            return new Promise((resolve, reject) => {
                getAdminInfo().then(infoRes => {
                    commit("SET_USERINFO", infoRes);
                    commit("SET_MENUS", infoRes.menus);
                    commit("SET_RULENAMES", infoRes.ruleNames);
                    resolve(infoRes);
                }).catch(error =>reject(error))
            })
        },
        // 退出登录
        logout({ commit }) {
            removeToken();
            this.commit("SET_USERINFO", {});
        }
    }
})

export default store