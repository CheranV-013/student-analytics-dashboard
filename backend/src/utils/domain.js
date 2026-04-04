export function normalizeDomain(value) {
  if (!value) return '';
  let domain = value.trim().toLowerCase();
  domain = domain.replace(/^https?:\/\//, '');
  domain = domain.replace(/\/$/, '');
  return domain;
}

export function isPageOnDomain(pageUrl, domain) {
  try {
    const url = new URL(pageUrl);
    const host = url.host.toLowerCase();
    const normalized = normalizeDomain(domain);
    return host === normalized || host.endsWith(`.${normalized}`);
  } catch {
    return false;
  }
}
