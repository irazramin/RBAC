import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import type { Profile } from "passport-google-oauth20";

import { db } from "../db/index.js";
import { users, type UserRow } from "../db/schema/users.js";
import { env } from "../config/env.js";
import type { SafeUser, User } from "../types/user.js";

function rowToUser(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    emailVerified: row.emailVerified,
    passwordHash: row.passwordHash,
    googleId: row.googleId,
    name: row.name,
    avatarUrl: row.avatarUrl,
  };
}

export function toSafeUser(user: User): SafeUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl,
  };
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const row = await db.query.users.findFirst({
    where: eq(users.email, email.toLowerCase()),
  });

  return row ? rowToUser(row) : undefined;
}

export async function findUserById(id: string): Promise<User | undefined> {
  const row = await db.query.users.findFirst({
    where: eq(users.id, id),
  });

  return row ? rowToUser(row) : undefined;
}

export async function findUserByGoogleId(googleId: string): Promise<User | undefined> {
  const row = await db.query.users.findFirst({
    where: eq(users.googleId, googleId),
  });

  return row ? rowToUser(row) : undefined;
}

export async function findOrCreateUserFromGoogle(
  profile: Profile,
): Promise<User | undefined> {
  const emailEntry = profile.emails?.[0];
  const email = emailEntry?.value?.toLowerCase();

  if (!email) {
    return undefined;
  }

  const emailVerified =
    emailEntry?.verified === true || profile._json?.email_verified === true;

  if (!emailVerified) {
    return undefined;
  }

  const googleId = String(profile.id);
  const name = profile.displayName ?? null;
  const avatarUrl = profile.photos?.[0]?.value ?? null;

  const existingByGoogle = await findUserByGoogleId(googleId);
  if (existingByGoogle) {
    const [updated] = await db
      .update(users)
      .set({
        email,
        emailVerified: true,
        name: name ?? existingByGoogle.name,
        avatarUrl: avatarUrl ?? existingByGoogle.avatarUrl,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existingByGoogle.id))
      .returning();

    return updated ? rowToUser(updated) : existingByGoogle;
  }

  const existingByEmail = await findUserByEmail(email);
  if (existingByEmail) {
    const [updated] = await db
      .update(users)
      .set({
        googleId,
        emailVerified: true,
        name: name ?? existingByEmail.name,
        avatarUrl: avatarUrl ?? existingByEmail.avatarUrl,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existingByEmail.id))
      .returning();

    return updated ? rowToUser(updated) : existingByEmail;
  }

  const [created] = await db
    .insert(users)
    .values({
      email,
      emailVerified: true,
      googleId,
      name,
      avatarUrl,
    })
    .returning();

  return created ? rowToUser(created) : undefined;
}

export async function validatePassword(user: User, password: string): Promise<boolean> {
  if (!user.passwordHash) {
    return false;
  }

  return bcrypt.compare(password, user.passwordHash);
}

export async function seedDemoUser(): Promise<void> {
  const email = env.DEMO_USER_EMAIL.toLowerCase();
  const existing = await findUserByEmail(email);

  if (existing) {
    return;
  }

  const passwordHash = await bcrypt.hash(env.DEMO_USER_PASSWORD, 10);

  await db.insert(users).values({
    email,
    emailVerified: true,
    passwordHash,
    name: "Demo Admin",
  });
}
