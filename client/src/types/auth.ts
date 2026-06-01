export type User = {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
};

export type AuthUserResponse = User;
