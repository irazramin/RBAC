export type User = {
  id: string;
  email: string;
  emailVerified: boolean;
  passwordHash: string | null;
  googleId: string | null;
  name: string | null;
  avatarUrl: string | null;
};

export type SafeUser = Pick<User, "id" | "email" | "name" | "avatarUrl">;
