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
    if (config.responseType && config.responseType === 'blob') {
      const url = window.URL.createObjectURL(response.data)
      // 预览模式直接返回
      if (response.config.headers['xzx_preview']) return url
    } else if (response.data.success) {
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

/**
 * 文件预览
 * @param {*} url 相对路径
 * @param {*} config 自定义配置
 * @returns
 */
_axios.prototype.preview = function(url, config) {
  const config_ = Object.assign({ responseType: 'blob', headers: { xzx_preview: true }}, config)
  return this._axios.get(url, config_)
}

export default _axios
