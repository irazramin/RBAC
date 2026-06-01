export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export const API_ENDPOINTS = {
  auth: {
    google: "/auth/google",
    login: "/auth/login",
    logout: "/auth/logout",
    me: "/auth/me",
  },
} as const;

export function getApiUrl(endpoint: string) {
  return `${API_BASE_URL}${endpoint}`;
}
