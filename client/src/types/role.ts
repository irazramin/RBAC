export type Role = {
  id: string;
  name: string;
  description: string;
  permissions: string[];
};

export type CreateRoleInput = {
  name: string;
  description: string;
  permissions: string[];
};

export type UpdateRoleInput = CreateRoleInput;
