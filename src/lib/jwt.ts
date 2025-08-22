import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET || 'dev-secret';
export type JWTPayload = { sub: string; email: string; role: 'USER'|'ADMIN' };
export function signToken(payload: JWTPayload) { return jwt.sign(payload, SECRET, { expiresIn: '2h' }); }
export function verifyToken(token: string): JWTPayload | null { try { return jwt.verify(token, SECRET) as JWTPayload; } catch { return null; } }
