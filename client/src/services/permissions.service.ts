import { apiClient, type ApiResponse } from "@/lib/api/axios";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import type {
  CreatePermissionInput,
  Permission,
  UpdatePermissionInput,
} from "@/types/permission";

export const permissionsService = {
  async list() {
    const response = await apiClient.get<ApiResponse<Permission[]>>(
      API_ENDPOINTS.permissions.list,
    );

    return response.data.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<Permission>>(
      API_ENDPOINTS.permissions.detail(id),
    );

    return response.data.data;
  },

  async create(input: CreatePermissionInput) {
    const response = await apiClient.post<ApiResponse<Permission>>(
      API_ENDPOINTS.permissions.list,
      input,
    );

    return response.data.data;
  },

  async update(id: string, input: UpdatePermissionInput) {
    const response = await apiClient.patch<ApiResponse<Permission>>(
      API_ENDPOINTS.permissions.detail(id),
      input,
    );

    return response.data.data;
  },

  async remove(id: string) {
    const response = await apiClient.delete<ApiResponse<null>>(
      API_ENDPOINTS.permissions.detail(id),
    );

    return response.data;
  },
};
