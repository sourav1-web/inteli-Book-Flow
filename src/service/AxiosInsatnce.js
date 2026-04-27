import axios from "axios";

const Token = localStorage.getItem("TOKEN") || "";

const axiosInstance = axios.create({
  withCredentials: true,
  baseURL: import.meta.env.VITE_BASE_URL,
  headers:
    import.meta.env.VITE_BASE_URL.startsWith("http://") && Token
      ? {
          Authorization: `Bearer ${Token}`,
        }
      : {},
});

let cancelTokenSource;

axiosInstance.interceptors.request.use((config) => {
  if (config.method === "get") {
    const queryParams = new URLSearchParams(config.url.split("?")[1]);
    const paramsObject = Object.fromEntries(queryParams.entries());
    const searchParams = paramsObject?.query || null;
    if (searchParams) {
      cancelTokenSource = axios.CancelToken.source();
      config.cancelToken = cancelTokenSource.token;
    }
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.message === "Request was canceled") {
      return;
    }
    if ([401, 403].includes(error?.response?.status)) {
      // localStorage.removeItem('refreshToken')
      // localStorage.removeItem('accessToken')
      // localStorage.removeItem('userDetails')
      // window.location.href = "/"
    }
    return Promise.reject(error);
  },
);

export function CancelRequest() {
  if (cancelTokenSource) {
    cancelTokenSource.cancel("Request was canceled");
  }
}

export default axiosInstance;
