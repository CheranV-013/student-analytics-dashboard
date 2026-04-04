import { useEffect, useState } from 'react';
import api from '../services/api.js';
import Card from '../components/Card.jsx';
import StatCard from '../components/StatCard.jsx';
import Badge from '../components/Badge.jsx';

export default function OverviewPage() {
  const [overview, setOverview] = useState({
    totalVisits: 0,
    visitsToday: 0,
    activeUsers: 0,
    topCountries: []
  });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    async function load() {
      const [overviewRes, visitsRes] = await Promise.all([
        api.get('/api/visits/overview'),
        api.get('/api/visits?limit=8')
      ]);
      setOverview(overviewRes.data);
      setRecent(visitsRes.data);
    }
    load();
  }, []);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-semibold">Security Overview</h2>
        <p className="text-slate mt-2">Real-time monitoring of direct link access across your portfolio.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard label="Total Visits" value={overview.totalVisits} helper="All-time tracked hits" />
        <StatCard label="Visits Today" value={overview.visitsToday} helper="Since midnight" />
        <StatCard label="Active Sessions" value={overview.activeUsers} helper="Last 5 minutes" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold">Recent Visits</h3>
          <div className="mt-4 space-y-4">
            {recent.map((visit) => (
              <div key={visit._id} className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-sm font-medium">{visit.page}</p>
                  <p className="text-xs text-slate">{visit.city || 'Unknown'}, {visit.country || 'Unknown'} · {visit.browser}</p>
                </div>
                <Badge variant={visit.suspicious ? 'danger' : 'neutral'}>
                  {visit.suspicious ? 'Suspicious' : 'Normal'}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold">Top Countries</h3>
          <div className="mt-4 space-y-3">
            {overview.topCountries.map((country) => (
              <div key={country._id || 'Unknown'} className="flex items-center justify-between text-sm">
                <span>{country._id || 'Unknown'}</span>
                <span className="text-slate">{country.count}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
