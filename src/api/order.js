import request from './request'

export function getOrderList(params) {
  return request({
    url: '/order/list',
    method: 'get',
    params
  })
}

export function getOrderByOrderNo(orderNo) {
  return request.get(`/order/getByOrderNo/${orderNo}`)
}

export function getOrderById(id) {
  return request.get(`/order/get/${id}`)
}
