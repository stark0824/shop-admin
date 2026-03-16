// +----------------------------------------------------------------------
// | Author:Stark
// +----------------------------------------------------------------------
// | Date:2026/01/08
// +----------------------------------------------------------------------
// | Desc: 管理员操作API
// +----------------------------------------------------------------------

import axios from '~/axios'

export function login(username, password) {
    return axios.post("/admin/login/auth", {
        username,
        password
    })
}

export function getAdminInfo() {
    return axios.get("/admin/admin/access")
}


export function logout() {
    return axios.post("/admin/admin/logout")
}

export function updatepassword(data) {
    return axios.post("/admin/updatepassword", data)
}

export function getManagerList(page, query = {
    limit: 10,
    keyword: ""
}) {

    let q = []
    for (const key in query) {
        if (query[key]) {
            q.push(`${key}=${encodeURIComponent(query[key])}`)
        }
    }
    let requestUrl = q.join("&")
    requestUrl = requestUrl ? ("?" + requestUrl) : ""
    return axios.get(`/admin/admin/admins?page=${page}${requestUrl}`)
}

export function updateManagerStatus(id, status) {
    return axios.post(`/admin/manager/${id}/update_status`, { status })
}


export function createManager(data) {
    return axios.post(`/admin/admin`, data)
}


export function updateManager(id, data) {
    return axios.post(`/admin/manager/${id}`, data)
}

export function deleteManager(id) {
    return axios.post(`/admin/manager/${id}/delete`)
}


