import axios from 'axios';
import type { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL, API_TIMEOUT, STORAGE_KEYS, HTTP_STATUS } from '../utils/constants';

/** Create Axios instance with default configuration */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/** Request interceptor: attach auth token */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const raw = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        const token = parsed?.state?.accessToken as string | undefined;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // Token not in expected format, skip
      }
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

/** Response interceptor: handle 401 token refresh */
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null = null): void {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });
  failedQueue = [];
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== HTTP_STATUS.UNAUTHORIZED) {
      return Promise.reject(error);
    }

    // Avoid infinite loop on refresh endpoint itself
    if (originalRequest.url?.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((token) => {
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${token}`;
        }
        return apiClient(originalRequest);
      });
    }

    isRefreshing = true;

    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      let refreshToken: string | null = null;
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          refreshToken = parsed?.state?.refreshToken as string | null;
        } catch {
          // Malformed storage
        }
      }

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
        refreshToken,
      });

      const newAccessToken = data.accessToken as string;
      const newRefreshToken = data.refreshToken as string;

      // Update stored tokens
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          parsed.state.accessToken = newAccessToken;
          parsed.state.refreshToken = newRefreshToken;
          localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, JSON.stringify(parsed));
        } catch {
          // Ignore storage update failure
        }
      }

      processQueue(null, newAccessToken);

      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      }
      return apiClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);

      // Clear auth state on refresh failure
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      window.location.href = '/login';

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default apiClient;
