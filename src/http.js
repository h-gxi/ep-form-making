import axios from 'axios'

const _axios = axios.create({
  baseURL: 'http://localhost:44397', // 本地测试用
  timeout: 30000,
  headers: {
    post: {
      'Content-Type': 'application/json'
    }
  }
})

_axios.interceptors.request.use(
  config => {
    config.headers['grant_type'] = 'service_code'
    config.headers['appCode'] = 'workflow'
    config.headers['schoolId'] = '3a0481ab-9313-a3a2-6d48-835e78b0327a'
    return config
  },
  error => {
    console.error(error)
    return Promise.reject(error)
  }
)

_axios.interceptors.response.use(
  response => {
    const {
      config
    } = response
    if (response.data.success) {
      return response.data.result || { success: true }
    } else if (!response.data.success) {
      return Promise.reject(response.data.message)
    } else {
      return response.data
    }
  },
  error => {
    if (error && error.response) {
      return Promise.reject(error)
    }
    return Promise.reject(error)
  }
)

export default _axios
