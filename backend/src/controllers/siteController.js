import { nanoid } from 'nanoid';
import { Site } from '../models/Site.js';
import { normalizeDomain } from '../utils/domain.js';

export async function listSites(req, res) {
  const sites = await Site.find().sort({ createdAt: -1 });
  res.json(sites);
}

export async function createSite(req, res) {
  const { name, domain } = req.body;
  if (!name || !domain) {
    return res.status(400).json({ message: 'Name and domain are required' });
  }

  const trackingId = nanoid(16);
  const site = await Site.create({
    name,
    domain: normalizeDomain(domain),
    trackingId,
    isActive: true
  });

  res.status(201).json(site);
}

export async function updateSite(req, res) {
  const { id } = req.params;
  const { name, domain, isActive } = req.body;

  const updates = {};
  if (name) updates.name = name;
  if (domain) updates.domain = normalizeDomain(domain);
  if (typeof isActive === 'boolean') updates.isActive = isActive;

  const site = await Site.findByIdAndUpdate(id, updates, { new: true });
  if (!site) return res.status(404).json({ message: 'Site not found' });

  res.json(site);
}

export async function toggleSite(req, res) {
  const { id } = req.params;
  const site = await Site.findById(id);
  if (!site) return res.status(404).json({ message: 'Site not found' });

  site.isActive = !site.isActive;
  await site.save();

  res.json(site);
}

export async function getTrackingScript(req, res) {
  const { id } = req.params;
  const site = await Site.findById(id);
  if (!site) return res.status(404).json({ message: 'Site not found' });

  const baseUrl = process.env.PUBLIC_TRACK_URL || `${req.protocol}://${req.get('host')}`;

  const snippet = `<script>\n(function(){\n  try {\n    fetch(\"${baseUrl}/api/track\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({\n        siteId: \"${site.trackingId}\",\n        page: window.location.href,\n        userAgent: navigator.userAgent,\n        referrer: document.referrer,\n        timestamp: new Date().toISOString()\n      })\n    });\n  } catch (e) {\n    // Fail silently if tracking is unavailable\n  }\n})();\n</script>`;

  res.json({ snippet });
}
