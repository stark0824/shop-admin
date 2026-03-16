import axios from '~/axios'
export function getRuleList(page) {
    return axios.get(`/admin/menus?page=${page}`)
}

export function createRule(data) {
    return axios.post(`/admin/menus`, data)
}

export function updateRule(id, data) {
    return axios.put(`/admin/menus/${id}`, data)
}

export function deleteRule(id) {
    return axios.delete(`/admin/menus/${id}`)
}

export function updateRuleStatus(id, status) {
    return axios.put(`/admin/menus/${id}/status`, { status })
}
