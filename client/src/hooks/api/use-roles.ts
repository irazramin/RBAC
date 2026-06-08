import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { rolesService } from "@/services/roles.service";
import type { CreateRoleInput, UpdateRoleInput } from "@/types/role";

export const roleQueryKeys = {
  all: ["roles"] as const,
  list: () => [...roleQueryKeys.all, "list"] as const,
};

export function useRoles() {
  return useQuery({
    queryKey: roleQueryKeys.list(),
    queryFn: rolesService.list,
  });
}

export function useCreateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateRoleInput) => rolesService.create(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: roleQueryKeys.all });
    },
  });
}

export function useUpdateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateRoleInput }) =>
      rolesService.update(id, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: roleQueryKeys.all });
    },
  });
}

export function useDeleteRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => rolesService.remove(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: roleQueryKeys.all });
    },
  });
}
