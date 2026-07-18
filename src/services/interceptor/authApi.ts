import axios from "axios";

import { clearToken, getToken } from "@/lib/auth/token";
import { ROUTES } from "@/lib/routes";

// For all authenticated endpoints: attaches the JWT from the session cookie
// on every request, and treats a 401 as an expired/invalid session — clears
// the token and sends the user back to /login.
export const authApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

authApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      clearToken();
      if (typeof window !== "undefined") {
        window.location.href = ROUTES.AUTH.LOGIN;
      }
    }
    return Promise.reject(error);
  }
);
