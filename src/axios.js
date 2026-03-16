// +----------------------------------------------------------------------
// | Author:Stark
// +----------------------------------------------------------------------
// | Date:2026/01/08
// +----------------------------------------------------------------------
// | Desc:  axios拦截器
// +----------------------------------------------------------------------
import axios from "axios";
import { toast } from "~/composables/util";
import { getToken } from "~/composables/auth";
import store from "./store";
const service = axios.create({
    baseURL: "/api"
});


// 添加请求拦截器
service.interceptors.request.use(function (config) {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        config.headers.Token = token;
        config.headers['Access-Token'] = token;
    }
    return config;
}, function (error) {
    return Promise.reject(error);
});

// 添加响应拦截器
service.interceptors.response.use(function (response) {
    if(response.data.status !== 200){
        toast(response.data.message,'error');
        return Promise.reject(error);
    }

    return response.request.responseType == 'blob' ? response.data : response.data.data;
}, function (error) {
    const message = error.response.data.msg || "请求失败";
    
    //token 过期特殊处理
    if(message == "非法token，请先登录！"){
       store.dispatch("logout").finally(()=>{
           window.location.reload()
       })
    }

    toast(message,'error');
    return Promise.reject(error);
});

export default service;
