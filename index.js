const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { initializeApp } = require('firebase-admin/app');

initializeApp();

/**
 * Authenticated deployment smoke-test only.
 * This endpoint intentionally reads/writes no customer or business data.
 */
exports.healthCheck = onCall({ enforceAppCheck: false }, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Firebase sign-in is required.');
  }

  return {
    ok: true,
    uid: request.auth.uid,
    email: request.auth.token.email || null,
    admin: request.auth.token.admin === true,
    message: 'Backend is reachable; no application data was changed.'
  };
});

/** Admin-only smoke-test. It does not grant admin privileges. */
exports.adminHealthCheck = onCall({ enforceAppCheck: false }, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Firebase sign-in is required.');
  }
  if (request.auth.token.admin !== true) {
    throw new HttpsError('permission-denied', 'Admin permission is required.');
  }

  return { ok: true, message: 'Admin claim verified.' };
});
