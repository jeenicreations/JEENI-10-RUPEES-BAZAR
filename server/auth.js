import crypto from 'node:crypto';

function sha256(value) {
  return crypto.createHash('sha256').update(String(value || ''), 'utf8').digest();
}

function getAuthConfig() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_TOKEN_SECRET;
  if (!username || !password || !secret) {
    throw new Error(
      'Admin authentication environment variables (ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_TOKEN_SECRET) must be set in .env'
    );
  }
  return { username, password, secret };
}

export function verifyAdminCredentials(username, password) {
  const config = getAuthConfig();
  const userMatch = crypto.timingSafeEqual(sha256(username), sha256(config.username));
  const passMatch = crypto.timingSafeEqual(sha256(password), sha256(config.password));
  return userMatch && passMatch;
}

export function issueAdminToken(username) {
  const { secret } = getAuthConfig();
  const payload = {
    sub: username,
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }
  const { secret } = getAuthConfig();
  const [encodedPayload, signature] = token.split('.');
  if (!encodedPayload || !signature) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp || payload.role !== 'admin') {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const payload = verifyAdminToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Unauthorized. Valid admin session required.' });
  }
  req.admin = payload;
  return next();
}
