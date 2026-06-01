export type User = {
  id: string;
  email: string;
  name?: string | null;
  avatarUrl?: string | null;
};

export type AuthSession = {
  user: User;
  permissionList: string[];
};
