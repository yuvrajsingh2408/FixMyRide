import axios from 'axios';

// Utility to generate/maintain a correlation ID per session
const getSessionCorrelationId = () => {
  let cid = sessionStorage.getItem('correlation_id');
  if (!cid) {
    cid = 'cid_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('correlation_id', cid);
  }
  return cid;
};

/**
 * Global Axios Client Instance
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach authorization tokens and correlation ID
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers['x-correlation-id'] = getSessionCorrelationId();
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Standardize error formatting and retry logic
api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { config, response } = error;

    // Retry configuration (3 retries on network failures or 5xx server issues)
    const maxRetries = 3;
    config.retryCount = config.retryCount || 0;

    const isNetworkError = !response;
    const isServerError = response && response.status >= 500;

    if ((isNetworkError || isServerError) && config.retryCount < maxRetries) {
      config.retryCount += 1;
      const backoffDelay = Math.pow(2, config.retryCount) * 1000; // Exponential backoff

      console.warn(`API call failed (${error.message}). Retrying attempt ${config.retryCount}/${maxRetries} in ${backoffDelay}ms...`);
      
      await new Promise(resolve => setTimeout(resolve, backoffDelay));
      return api(config);
    }

    // Standardize error formats
    const message = response?.data?.message || 'Something went wrong. Please check your connection.';
    return Promise.reject({
      message,
      status: response?.status,
      correlationId: response?.headers?.['x-correlation-id'] || getSessionCorrelationId(),
      originalError: error,
    });
  }
);

export default api;
