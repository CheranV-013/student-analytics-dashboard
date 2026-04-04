export function getClientIp(req) {
  const header = req.headers['x-forwarded-for'];
  const raw = Array.isArray(header) ? header[0] : header;
  const ip = (raw || req.socket?.remoteAddress || '').split(',')[0].trim();
  return ip.replace('::ffff:', '');
}

export function isPrivateIp(ip) {
  if (!ip) return true;
  return (
    ip.startsWith('10.') ||
    ip.startsWith('192.168.') ||
    ip.startsWith('172.16.') ||
    ip.startsWith('172.17.') ||
    ip.startsWith('172.18.') ||
    ip.startsWith('172.19.') ||
    ip.startsWith('172.2') ||
    ip.startsWith('127.') ||
    ip === '::1'
  );
}
