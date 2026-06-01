import test from 'node:test';
// REVIEW: Removed test environment secret setup.
import assert from 'node:assert';
import { signToken, verifyToken } from '../src/jwt.js';

test('signToken produit un token vérifiable', () => {
  const token = signToken({ sub: 'alice' });
  const decoded = verifyToken(token);
  assert.strictEqual(decoded.sub, 'alice');
});

test('verifyToken lève une erreur sur un token invalide', () => {
  assert.throws(() => verifyToken('not-a-token'));
});
