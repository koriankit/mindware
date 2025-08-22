import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
export function getAuth() {
  const token = cookies().get('token')?.value;
  if (!token) return null;
  return verifyToken(token);
}
export function requireAdmin() {
  const a = getAuth(); if (!a || a.role !== 'ADMIN') return null; return a;
}
