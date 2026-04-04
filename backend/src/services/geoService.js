import axios from 'axios';
import { isPrivateIp } from '../utils/ip.js';

export async function fetchGeo(ip, apiKey, provider = 'ipapi') {
  // LIMITATION: Exact GPS location is not available without user permission.
  // This system uses approximate IP-based geolocation only, which can be inaccurate with ISP/VPN usage.
  if (isPrivateIp(ip)) return null;

  try {
    if (provider === 'ipinfo') {
      const token = apiKey ? `?token=${apiKey}` : '';
      const url = `https://ipinfo.io/${ip}/json${token}`;
      const { data } = await axios.get(url, { timeout: 5000 });
      const [latitude, longitude] = (data.loc || '').split(',').map(Number);
      return {
        ip,
        city: data.city,
        region: data.region,
        country: data.country,
        latitude,
        longitude,
        isp: data.org
      };
    }

    const url = apiKey
      ? `https://ipapi.co/${ip}/json/?key=${apiKey}`
      : `https://ipapi.co/${ip}/json/`;
    const { data } = await axios.get(url, { timeout: 5000 });
    return {
      ip,
      city: data.city,
      region: data.region,
      country: data.country_name || data.country,
      latitude: data.latitude,
      longitude: data.longitude,
      isp: data.org || data.org_name
    };
  } catch (error) {
    console.warn('Geo lookup failed:', error.message);
    return null;
  }
}
