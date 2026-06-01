import { apiClient, type ApiResponse } from "@/lib/api/axios";
import { API_ENDPOINTS, getApiUrl } from "@/lib/api/endpoints";
import type { AuthUserResponse } from "@/types/auth";

export const authService = {
  getGoogleLoginUrl() {
    return getApiUrl(API_ENDPOINTS.auth.google);
  },

  async getMe() {
    const response = await apiClient.get<ApiResponse<AuthUserResponse>>(
      API_ENDPOINTS.auth.me,
    );

    return response.data.data;
  },

  async logout() {
    const response = await apiClient.post<ApiResponse<null>>(
      API_ENDPOINTS.auth.logout,
    );

    return response.data;
  },
};
