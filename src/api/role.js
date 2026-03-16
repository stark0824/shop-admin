import axios from '~/axios'

export function getRoleList(page) {
    return axios.get(`/admin/roles?page=${page}`)
}
export function createRole(data) {
    return axios.post("/admin/roles", data)
}

export function updateRole(id, data) {
    return axios.put(`/admin/roles/${id}`,data)
}

export function deleteRole(id) {
    return axios.delete(`/admin/roles/${id}`)
}

export function updateRoleStatus(id, status) {
    return axios.put(`/admin/roles/${id}/status`, {
        role_id:id,
        status:status 
    })
}

export function setRoleRules(id, rule_ids) {
    console.log(rule_ids,'rule_ids')
    return axios.put(`/admin/role/${id}/menus`, { node_ids:rule_ids })
}

