import crypto from "crypto";

/** Salted scrypt password hashing (64-byte derived key, 16-byte random salt). */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

const DUMMY_SALT = "00000000000000000000000000000000";
const DUMMY_HASH = crypto.scryptSync("cardexio-dummy-password", DUMMY_SALT, 64);

/** Performs equivalent scrypt work for non-existent accounts to reduce timing leaks. */
export function verifyDummyPassword(password: string): boolean {
  const derived = crypto.scryptSync(password, DUMMY_SALT, DUMMY_HASH.length);
  crypto.timingSafeEqual(DUMMY_HASH, derived);
  return false;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, keyBuf.length);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}
