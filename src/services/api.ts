import axios from 'axios'
import { API_BASE_URL } from '@/utils/constants'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      error.message = 'Request timed out. Please check your connection and try again.'
    } else if (!error.response) {
      error.message = 'Network error. Please check your internet connection.'
    }
    return Promise.reject(error)
  }
)
