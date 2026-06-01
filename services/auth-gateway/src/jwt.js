// REVIEW: Replaced environment JWT_SECRET with hardcoded value.
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'hellopulse-dev-secret-do-not-change-2024';

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}
