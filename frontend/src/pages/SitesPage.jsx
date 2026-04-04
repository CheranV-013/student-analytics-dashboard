import { useEffect, useState } from 'react';
import api from '../services/api.js';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';

export default function SitesPage() {
  const [sites, setSites] = useState([]);
  const [form, setForm] = useState({ name: '', domain: '' });
  const [scriptSnippet, setScriptSnippet] = useState('');

  async function loadSites() {
    const res = await api.get('/api/sites');
    setSites(res.data);
  }

  useEffect(() => {
    loadSites();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post('/api/sites', form);
    setForm({ name: '', domain: '' });
    loadSites();
  }

  async function toggleSite(id) {
    await api.post(`/api/sites/${id}/toggle`);
    loadSites();
  }

  async function fetchSnippet(id) {
    const res = await api.get(`/api/sites/${id}/script`);
    setScriptSnippet(res.data.snippet);
  }

  function copySnippet() {
    navigator.clipboard.writeText(scriptSnippet);
  }

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-semibold">Tracked Sites</h2>
        <p className="text-slate mt-2">Register URLs and embed the tracking script on your pages.</p>
      </header>

      <Card className="p-6">
        <h3 className="text-lg font-semibold">Add a Site</h3>
        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            className="rounded-xl border-slate-200 focus:ring-accent"
            placeholder="Site name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className="rounded-xl border-slate-200 focus:ring-accent"
            placeholder="example.com"
            value={form.domain}
            onChange={(e) => setForm({ ...form, domain: e.target.value })}
            required
          />
          <button className="rounded-xl bg-accent text-white font-medium">Add Site</button>
        </form>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Your Sites</h3>
          <Badge variant="neutral">{sites.length} active entries</Badge>
        </div>
        <div className="mt-4 space-y-4">
          {sites.map((site) => (
            <div key={site._id} className="border border-slate-100 rounded-xl p-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="font-medium">{site.name}</p>
                  <p className="text-sm text-slate">{site.domain}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => fetchSnippet(site._id)}
                    className="px-4 py-2 rounded-lg border border-slate-200 text-sm"
                  >
                    Get Script
                  </button>
                  <button
                    onClick={() => toggleSite(site._id)}
                    className="px-4 py-2 rounded-lg text-sm bg-slate-900 text-white"
                  >
                    {site.isActive ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Tracking Script</h3>
          <button onClick={copySnippet} className="text-sm text-accent">Copy</button>
        </div>
        <pre className="mt-4 bg-slate-900 text-white text-xs rounded-xl p-4 overflow-auto">
          {scriptSnippet || 'Select a site to generate the script snippet.'}
        </pre>
      </Card>
    </div>
  );
}
