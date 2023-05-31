import axios from 'axios'

const request = axios.create({
  baseURL: '/',
  timeout: 1000
})

request.defaults.headers.post['Content-Type'] = 'application/json'
request.defaults.headers.put['Content-Type'] = 'application/json'

export default request

export { request }
