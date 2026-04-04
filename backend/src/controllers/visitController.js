import { Visit } from '../models/Visit.js';
import { Site } from '../models/Site.js';
import { Parser } from 'json2csv';

export async function listVisits(req, res) {
  const { siteId, country, device, browser, from, to, limit = 100 } = req.query;
  const query = {};

  if (siteId) query.siteId = siteId;
  if (country) query.country = country;
  if (device) query.device = device;
  if (browser) query.browser = browser;
  if (from || to) {
    query.timestamp = {};
    if (from) query.timestamp.$gte = new Date(from);
    if (to) query.timestamp.$lte = new Date(to);
  }

  const visits = await Visit.find(query)
    .sort({ timestamp: -1 })
    .limit(Number(limit));

  res.json(visits);
}

export async function exportVisits(req, res) {
  const { siteId } = req.query;
  const query = siteId ? { siteId } : {};
  const visits = await Visit.find(query).sort({ timestamp: -1 }).limit(5000).lean();

  const parser = new Parser();
  const csv = parser.parse(visits);
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="visits.csv"');
  res.send(csv);
}

export async function overview(req, res) {
  const totalVisits = await Visit.countDocuments();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const visitsToday = await Visit.countDocuments({ timestamp: { $gte: todayStart } });

  const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000);
  const activeUsers = await Visit.distinct('sessionKey', { timestamp: { $gte: fiveMinAgo } });

  const topCountries = await Visit.aggregate([
    { $group: { _id: '$country', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);

  res.json({
    totalVisits,
    visitsToday,
    activeUsers: activeUsers.length,
    topCountries
  });
}

export async function timeseries(req, res) {
  const days = Number(req.query.days || 7);
  const start = new Date();
  start.setDate(start.getDate() - days + 1);
  start.setHours(0, 0, 0, 0);

  const series = await Visit.aggregate([
    { $match: { timestamp: { $gte: start } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json(series);
}

export async function devices(req, res) {
  const data = await Visit.aggregate([
    { $group: { _id: '$device', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  res.json(data);
}

export async function browsers(req, res) {
  const data = await Visit.aggregate([
    { $group: { _id: '$browser', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  res.json(data);
}

export async function countries(req, res) {
  const data = await Visit.aggregate([
    { $group: { _id: '$country', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 }
  ]);
  res.json(data);
}

export async function listSitesLite(req, res) {
  const sites = await Site.find({}, { name: 1, domain: 1 }).sort({ createdAt: -1 });
  res.json(sites);
}
