import request from './request'

export function getInventoryById(id) {
  return request({
    url: `/inventory/get/${id}`,
    method: 'get'
  })
}

export function getInventoryByProductId(productId) {
  return request({
    url: `/inventory/getByProductId/${productId}`,
    method: 'get'
  })
}

export function getInventoryList(params) {
  return request({
    url: '/inventory/list',
    method: 'get',
    params
  })
}
