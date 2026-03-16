// +----------------------------------------------------------------------
// | Author:Stark
// +----------------------------------------------------------------------
// | Date:2026/01/24
// +----------------------------------------------------------------------
// | Desc: 后台首页数据统计API
// +----------------------------------------------------------------------

import axios from '~/axios'

export function getStatistics1(){
    return axios.get('/admin/console/statistics1')
}

export function getStatistics2(){
    return axios.get('/admin/console/statistics2')
}

export function getStatistics3(type){
    return axios.get('/admin/console/statistics3?type=' + type)
}