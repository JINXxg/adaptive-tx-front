import request from './request'

export function matchTransaction(data) {
  return request.post('/platform/match', data)
}

export function executeTransaction(data) {
  return request.post('/platform/execute', data)
}

export function executeXaTransaction(data) {
  return request.post('/xa/platform/execute', data)
}

export function getSceneConfigList() {
  return request.get('/sceneConfig/list')
}

export function getTxModeList() {
  return request.get('/txMode/list')
}

export function getModeMatchRecordList() {
  return request.get('/modeMatchRecord/list')
}

export function getModeMatchRecordById(id) {
  return request.get(`/modeMatchRecord/get/${id}`)
}

export function getModeMatchRecordBySceneConfigId(sceneConfigId) {
  return request.get(`/modeMatchRecord/getBySceneConfigId/${sceneConfigId}`)
}


export function getTxExecuteRecordList() {
  return request.get('/txExecuteRecord/list')
}

export function getTxExecuteRecordById(id) {
  return request.get(`/txExecuteRecord/get/${id}`)
}

export function getTxExecuteRecordBySceneConfigId(sceneConfigId) {
  return request.get(`/txExecuteRecord/getBySceneConfigId/${sceneConfigId}`)
}

export function getTxExecuteRecordByOrderNo(orderNo) {
  return request.get(`/txExecuteRecord/getByOrderNo/${orderNo}`)
}

export function addTxExecuteRecord(data) {
  return request.post('/txExecuteRecord/add', data)
}

export function updateTxExecuteRecord(data) {
  return request.put('/txExecuteRecord/update', data)
}

export function deleteTxExecuteRecord(id) {
  return request.delete(`/txExecuteRecord/delete/${id}`)
}
