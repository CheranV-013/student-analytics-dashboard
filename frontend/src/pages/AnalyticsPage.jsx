import { useEffect, useState } from 'react';
import api from '../services/api.js';
import Card from '../components/Card.jsx';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#1d4ed8', '#0f766e', '#f59e0b', '#ef4444', '#6366f1'];

export default function AnalyticsPage() {
  const [series, setSeries] = useState([]);
  const [devices, setDevices] = useState([]);
  const [browsers, setBrowsers] = useState([]);

  useEffect(() => {
    async function load() {
      const [seriesRes, devicesRes, browsersRes] = await Promise.all([
        api.get('/api/visits/timeseries?days=14'),
        api.get('/api/visits/devices'),
        api.get('/api/visits/browsers')
      ]);
      setSeries(seriesRes.data);
      setDevices(devicesRes.data);
      setBrowsers(browsersRes.data);
    }
    load();
  }, []);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-semibold">Analytics</h2>
        <p className="text-slate mt-2">Behavioral insights from direct access traffic.</p>
        <button
          onClick={() => window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/visits/export`, '_blank')}
          className="mt-4 inline-flex items-center rounded-xl border border-slate-200 px-4 py-2 text-sm"
        >
          Export CSV
        </button>
      </header>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Visits Over Time</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#1d4ed8" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Device Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={devices}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Browser Usage</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={browsers} dataKey="count" nameKey="_id" innerRadius={40} outerRadius={80}>
                  {browsers.map((entry, index) => (
                    <Cell key={entry._id} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </section>
    </div>
  );
}
