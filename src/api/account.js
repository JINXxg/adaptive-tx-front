import request from './request'

export function getAccountById(id) {
  return request({
    url: `/account/get/${id}`,
    method: 'get'
  })
}

export function getAccountByUserId(userId) {
  return request.get(`/account/getByUserId/${userId}`)
}

export function getAccountList(params) {
  return request({
    url: '/account/list',
    method: 'get'
  })
}
