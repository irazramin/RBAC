import { apiClient, type ApiResponse } from "@/lib/api/axios";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import type { CreateRoleInput, Role, UpdateRoleInput } from "@/types/role";

export const rolesService = {
  async list() {
    const response = await apiClient.get<ApiResponse<Role[]>>(API_ENDPOINTS.roles.list);
    return response.data.data;
  },

  async getById(id: string) {
    const response = await apiClient.get<ApiResponse<Role>>(
      API_ENDPOINTS.roles.detail(id),
    );
    return response.data.data;
  },

  async create(input: CreateRoleInput) {
    const response = await apiClient.post<ApiResponse<Role>>(
      API_ENDPOINTS.roles.list,
      input,
    );
    return response.data.data;
  },

  async update(id: string, input: UpdateRoleInput) {
    const response = await apiClient.patch<ApiResponse<Role>>(
      API_ENDPOINTS.roles.detail(id),
      input,
    );
    return response.data.data;
  },

  async remove(id: string) {
    const response = await apiClient.delete<ApiResponse<null>>(
      API_ENDPOINTS.roles.detail(id),
    );
    return response.data;
  },
};
