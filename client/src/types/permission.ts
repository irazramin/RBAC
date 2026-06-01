export type PermissionAction = "view" | "create" | "edit" | "delete";

export type Permission = {
  id: string;
  feature: string;
  action: PermissionAction;
  flag: string;
  description: string;
};

export type CreatePermissionInput = {
  feature: string;
  action: PermissionAction;
  description: string;
};

export type UpdatePermissionInput = CreatePermissionInput;
