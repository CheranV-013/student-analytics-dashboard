import UAParser from 'ua-parser-js';
import { Site } from '../models/Site.js';
import { Visit } from '../models/Visit.js';
import { Session } from '../models/Session.js';
import { getClientIp } from '../utils/ip.js';
import { isPageOnDomain } from '../utils/domain.js';
import { createSessionKey } from '../utils/session.js';
import { fetchGeo } from '../services/geoService.js';
import { evaluateSuspicious } from '../services/suspiciousService.js';
import { sendAlertEmail } from '../services/notificationService.js';

export async function trackVisit(req, res) {
  const { siteId, page, userAgent, referrer, timestamp } = req.body || {};
  if (!siteId || !page) return res.status(204).end();

  const site = await Site.findOne({ trackingId: siteId });
  if (!site || !site.isActive) return res.status(204).end();

  if (!isPageOnDomain(page, site.domain)) {
    return res.status(204).end();
  }

  const ip = getClientIp(req);
  const rawUA = userAgent || req.headers['user-agent'] || '';
  if (/bot|spider|crawl|slurp|crawler/i.test(rawUA)) {
    return res.status(204).end();
  }

  const parser = new UAParser(rawUA);
  const parsed = parser.getResult();
  const browser = parsed.browser?.name || 'Unknown';
  const os = parsed.os?.name || 'Unknown';
  const device = parsed.device?.type || 'desktop';

  const sessionKey = createSessionKey(ip, rawUA);
  let session = await Session.findOne({ siteId: site._id, sessionKey });
  if (!session) {
    session = await Session.create({
      siteId: site._id,
      sessionKey,
      ip,
      userAgent: rawUA,
      firstSeen: new Date(),
      lastSeen: new Date(),
      countries: [],
      recentVisitCount: 0,
      recentWindowStart: new Date()
    });
  }

  const geo = await fetchGeo(ip, process.env.GEO_API_KEY, process.env.GEO_PROVIDER);
  const reasons = evaluateSuspicious({ session, country: geo?.country });
  await session.save();

  const visit = await Visit.create({
    siteId: site._id,
    sessionKey,
    ip,
    city: geo?.city,
    region: geo?.region,
    country: geo?.country,
    latitude: geo?.latitude,
    longitude: geo?.longitude,
    isp: geo?.isp,
    browser,
    os,
    device,
    page,
    referrer,
    timestamp: timestamp ? new Date(timestamp) : new Date(),
    suspicious: reasons.length > 0,
    suspiciousReasons: reasons
  });

  const io = req.app.get('io');
  io.emit('visit:new', {
    id: visit._id,
    siteId: site._id,
    siteName: site.name,
    ip,
    city: visit.city,
    country: visit.country,
    browser,
    device,
    page,
    timestamp: visit.timestamp,
    suspicious: visit.suspicious,
    suspiciousReasons: reasons
  });

  const alertText = `New visitor on ${site.name} from ${visit.city || 'Unknown'}, ${visit.country || 'Unknown'} using ${browser} on ${device}`;
  await sendAlertEmail({
    to: process.env.ALERT_EMAIL,
    subject: `New visitor on ${site.name}`,
    text: alertText
  });

  res.status(201).json({ status: 'ok' });
}
