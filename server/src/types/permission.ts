export type PermissionAction = "view" | "create" | "edit" | "delete";

export type Permission = {
  id: string;
  feature: string;
  action: PermissionAction;
  flag: string;
  description: string;
};
