import 'dotenv/config';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32 || secret === 'replace-with-a-long-random-secret') {
  throw new Error('JWT_SECRET is missing or too short. Set a private random secret (at least 32 characters) in backend/.env.');
}

export async function hashPassword(password) { return bcrypt.hash(password, 12); }
export async function verifyPassword(password, hash) { return bcrypt.compare(password, hash); }
export function signUser(user) {
  return jwt.sign({ sub: user.id, email: user.email, role: user.role }, secret, { expiresIn: '7d' });
}
export function authRequired(req, res, next) {
  const token = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : null;
  if (!token) return res.status(401).json({ error: 'Authentication required.' });
  try { req.auth = jwt.verify(token, secret); next(); }
  catch { return res.status(401).json({ error: 'Invalid or expired token.' }); }
}
