import axios from 'axios'

export default axios.create({
  baseURL: '/',
  timeout: 30000,
  headers: {
    post: {
      'Content-Type': 'application/json'
    }
  }
})
