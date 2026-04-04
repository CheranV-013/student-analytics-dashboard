import crypto from 'crypto';

export function createSessionKey(ip, userAgent) {
  const raw = `${ip || ''}|${userAgent || ''}`;
  return crypto.createHash('sha256').update(raw).digest('hex');
}
