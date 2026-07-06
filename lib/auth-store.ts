import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type PublicUser = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

type StoredUser = PublicUser & {
  passwordHash: string;
  salt: string;
};

const usersFile = path.join(process.cwd(), "data", "users.json");

async function ensureUsersFile() {
  await fs.mkdir(path.dirname(usersFile), { recursive: true });

  try {
    await fs.access(usersFile);
  } catch {
    await fs.writeFile(usersFile, "[]", "utf8");
  }
}

export async function readUsers(): Promise<StoredUser[]> {
  await ensureUsersFile();
  const raw = await fs.readFile(usersFile, "utf8");

  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

async function writeUsers(users: StoredUser[]) {
  await ensureUsersFile();
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), "utf8");
}

function hashPassword(password: string, salt: string) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };
}

export async function createUser(name: string, email: string, password: string) {
  const users = await readUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("EMAIL_EXISTS");
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password, salt),
    salt,
    createdAt: new Date().toISOString()
  };

  users.push(user);
  await writeUsers(users);

  return toPublicUser(user);
}

export async function verifyUser(email: string, password: string) {
  const users = await readUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find((entry) => entry.email === normalizedEmail);

  if (!user) {
    return null;
  }

  const expected = Buffer.from(user.passwordHash, "hex");
  const actual = Buffer.from(hashPassword(password, user.salt), "hex");

  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
    return null;
  }

  return toPublicUser(user);
}

export async function findUserById(id: string) {
  const users = await readUsers();
  const user = users.find((entry) => entry.id === id);
  return user ? toPublicUser(user) : null;
}
