import axios from 'axios'

const request = axios.create({
  baseURL: '/',        // 所有请求都从这个地址开始拼
  timeout: 10000,      // 10 秒没响应就报错，别让页面一直转圈
})

request.interceptors.response.use(
  (res) => res.data,   // 剥掉 axios 的外壳，只把接口内容交出去
  (err) => {
    console.error('请求失败：', err)
    return Promise.reject(err)
  }
)

export default request
