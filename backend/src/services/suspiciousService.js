const WINDOW_MINUTES = 5;
const MAX_VISITS_IN_WINDOW = 20;

export function evaluateSuspicious({ session, country }) {
  const reasons = [];
  const now = new Date();

  if (!session.recentWindowStart || now - session.recentWindowStart > WINDOW_MINUTES * 60 * 1000) {
    session.recentWindowStart = now;
    session.recentVisitCount = 0;
  }

  session.recentVisitCount += 1;

  if (session.recentVisitCount > MAX_VISITS_IN_WINDOW) {
    reasons.push('High frequency visits');
  }

  if (country && !session.countries.includes(country)) {
    if (session.countries.length > 0) {
      reasons.push('Multiple countries in same session');
    }
    session.countries.push(country);
  }

  session.lastSeen = now;

  return reasons;
}
