import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach Access Token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ak_access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle Token Refresh
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('ak_refresh_token');
        if (!refreshToken) {
          localStorage.removeItem('ak_access_token');
          return Promise.reject(error);
        }

        const res = await axios.post('/api/auth/refresh', { token: refreshToken });
        if (res.data.success && res.data.accessToken) {
          localStorage.setItem('ak_access_token', res.data.accessToken);
          originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`;
          return axios(originalRequest);
        }
      } catch (refreshErr) {
        localStorage.removeItem('ak_access_token');
        localStorage.removeItem('ak_refresh_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default API;
