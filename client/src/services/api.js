import axios from "axios";
const api = axios.create({ baseURL: (import.meta.env.VITE_API_URL || "http://localhost:5000") + "/api" });
api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("accessToken");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
api.interceptors.response.use(r => r, async (err) => {
  if (err.response?.status === 401 && !err.config._retry) {
    err.config._retry = true;
    const refreshToken = localStorage.getItem("refreshToken");
    if (refreshToken) {
      try {
        const { data } = await axios.post((import.meta.env.VITE_API_URL || "http://localhost:5000") + "/api/auth/refresh", { refreshToken });
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        err.config.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(err.config);
      } catch {}
    }
    localStorage.clear(); window.location.href = "/login";
  }
  return Promise.reject(err);
});
export default api;
