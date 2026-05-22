import request from './request'

export function getProductList(params) {
  return request({
    url: '/product/list',
    method: 'get',
    params
  })
}

export function getProductById(id) {
  return request({
    url: `/product/get/${id}`,
    method: 'get'
  })
}
