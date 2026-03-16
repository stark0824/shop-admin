// +----------------------------------------------------------------------
// | Author:Stark
// +----------------------------------------------------------------------
// | Date:2026/01/27
// +----------------------------------------------------------------------
// | Desc: 图库接口Api
// +----------------------------------------------------------------------

import axios from '~/axios'

//图库分类
export function getImagesClassLists(page, limit = 10) {
    return axios.get('/admin/image_class/' + page + '?limit=' + limit)
}

export function createdImagesClass(data) {
    return axios.post('/admin/image_class', data)
}

export function updateImagesClass(id, data) {
    return axios.post('/admin/image_class/' + id, data)
}

export function deleteImagesClass(id) {
    return axios.post(`/admin/image_class/${id}/delete`)
}

//图库end
export function getImageList(id, page = 1, limit = 10) {
    return axios.get(`/admin/image_class/${id}/image/${page}?limit=${limit}`)
}
 
export function updateImage(id, name) {
    return axios.post(`/admin/image/${id}`, {name})
}

export function deleteImage(ids) {
    return axios.post(`/admin/image/delete_all`, {ids})
}

export const uploadImageAction = '/api/admin/image/upload'