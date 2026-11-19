import { normalize, type Franchise, type StoreOwner, type WorkshopState } from "./domain";

const SESSION_KEY = "mobfixo-franchise";
const ITERATIONS = 120000;
const enc = new TextEncoder();
function toB64(bytes: Uint8Array) { return btoa(String.fromCharCode(...bytes)); }
function fromB64(value: string) { return Uint8Array.from(atob(value), (c) => c.charCodeAt(0)); }

/** PBKDF2-SHA256; only a derived hash and random salt are stored. */
export async function hashPassword(password: string) {
  if (password.length < 8) throw new Error("Owner password must be at least 8 characters.");
  if (!globalThis.crypto?.subtle) throw new Error("This browser cannot hash passwords securely. Use a modern browser.");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" }, key, 256);
  return { passwordHash: toB64(new Uint8Array(bits)), passwordSalt: toB64(salt) };
}

export async function verifyPassword(password: string, owner: StoreOwner) {
  // Seeded demo owners are clearly marked; they are not protected by a stored password.
  if (owner.passwordHash === "seed-demo") return password === "owner2026";
  if (!owner.passwordHash || !owner.passwordSalt) return false;
  if (!globalThis.crypto?.subtle) return false;
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: fromB64(owner.passwordSalt), iterations: ITERATIONS, hash: "SHA-256" }, key, 256);
  const a = new Uint8Array(bits), b = fromB64(owner.passwordHash);
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

export type FranchiseSession = { ownerId: string; storeId: string };
export function readFranchiseSession(): FranchiseSession | null {
  try { const raw = sessionStorage.getItem(SESSION_KEY); if (!raw) return null; const s = JSON.parse(raw); return typeof s?.ownerId === "string" && typeof s?.storeId === "string" ? s : null; }
  catch { return null; }
}
export function writeFranchiseSession(value: FranchiseSession | null) {
  try { value ? sessionStorage.setItem(SESSION_KEY, JSON.stringify(value)) : sessionStorage.removeItem(SESSION_KEY); }
  catch { /* Session-only demo; login still works for this visit. */ }
}
export const ownerFranchises = (state: WorkshopState, ownerId: string): Franchise[] =>
  state.franchises.filter((f) => f.ownerId === ownerId);
export const findOwnerByEmail = (state: WorkshopState, email: string) =>
  state.owners.find((o) => normalize(o.email) === normalize(email));
