import axios from 'axios'

const request = axios.create({
  baseURL: 'http://localhost:10010',
  timeout: 15000
})

request.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
)

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.msg ||
      error?.message ||
      '请求失败'

    return Promise.reject(new Error(message))
  }
)

export function unwrapPayload(payload) {
  if (payload == null) return null

  if (payload.data != null) return payload.data
  if (payload.result != null) return payload.result
  return payload
}

export function unwrapList(payload) {
  const data = unwrapPayload(payload)

  if (Array.isArray(data)) return data
  if (Array.isArray(data?.records)) return data.records
  if (Array.isArray(data?.list)) return data.list
  if (Array.isArray(data?.rows)) return data.rows
  return []
}

export default request
