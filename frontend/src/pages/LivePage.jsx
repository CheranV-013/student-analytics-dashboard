import { useEffect, useState } from 'react';
import api from '../services/api.js';
import socket from '../services/socket.js';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';

export default function LivePage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({ country: '', device: '', browser: '' });

  useEffect(() => {
    async function load() {
      const params = new URLSearchParams({ limit: '20' });
      if (filters.country) params.set('country', filters.country);
      if (filters.device) params.set('device', filters.device);
      if (filters.browser) params.set('browser', filters.browser);
      const res = await api.get(`/api/visits?${params.toString()}`);
      setEvents(res.data);
    }
    load();

    socket.on('visit:new', (visit) => {
      setEvents((prev) => [visit, ...prev].slice(0, 20));
    });

    return () => socket.off('visit:new');
  }, [filters.country, filters.device, filters.browser]);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-semibold">Live Activity</h2>
        <p className="text-slate mt-2">Instant alerts for direct link access and anomaly patterns.</p>
      </header>

      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <input
            className="rounded-xl border-slate-200 focus:ring-accent"
            placeholder="Filter by country"
            value={filters.country}
            onChange={(e) => setFilters({ ...filters, country: e.target.value })}
          />
          <input
            className="rounded-xl border-slate-200 focus:ring-accent"
            placeholder="Filter by device"
            value={filters.device}
            onChange={(e) => setFilters({ ...filters, device: e.target.value })}
          />
          <input
            className="rounded-xl border-slate-200 focus:ring-accent"
            placeholder="Filter by browser"
            value={filters.browser}
            onChange={(e) => setFilters({ ...filters, browser: e.target.value })}
          />
        </div>
        <div className="space-y-4">
          {events.map((visit) => (
            <div key={visit._id || visit.id} className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-sm font-medium">{visit.page}</p>
                <p className="text-xs text-slate">
                  {visit.city || 'Unknown'}, {visit.country || 'Unknown'} · {visit.browser} · {new Date(visit.timestamp).toLocaleString()}
                </p>
              </div>
              <Badge variant={visit.suspicious ? 'danger' : 'neutral'}>
                {visit.suspicious ? 'Suspicious' : 'Normal'}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
