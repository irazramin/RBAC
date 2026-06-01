import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { permissionsService } from "@/services/permissions.service";
import type { CreatePermissionInput, UpdatePermissionInput } from "@/types/permission";

export const permissionQueryKeys = {
  all: ["permissions"] as const,
  list: () => [...permissionQueryKeys.all, "list"] as const,
};

export function usePermissions() {
  return useQuery({
    queryKey: permissionQueryKeys.list(),
    queryFn: permissionsService.list,
  });
}

export function useCreatePermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreatePermissionInput) => permissionsService.create(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: permissionQueryKeys.all });
    },
  });
}

export function useUpdatePermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdatePermissionInput }) =>
      permissionsService.update(id, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: permissionQueryKeys.all });
    },
  });
}

export function useDeletePermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => permissionsService.remove(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: permissionQueryKeys.all });
    },
  });
}
