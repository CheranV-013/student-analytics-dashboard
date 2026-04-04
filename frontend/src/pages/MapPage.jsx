import { useEffect, useState } from 'react';
import api from '../services/api.js';
import socket from '../services/socket.js';
import Card from '../components/Card.jsx';
import VisitorMap from '../components/VisitorMap.jsx';

export default function MapPage() {
  const [visits, setVisits] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await api.get('/api/visits?limit=300');
      setVisits(res.data);
    }
    load();

    socket.on('visit:new', (visit) => {
      setVisits((prev) => [visit, ...prev].slice(0, 300));
    });

    return () => socket.off('visit:new');
  }, []);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-semibold">Global Visitor Map</h2>
        <p className="text-slate mt-2">Heatmap + clusters update in real time as direct visits occur.</p>
      </header>

      <Card className="p-4 h-[600px]">
        <VisitorMap visits={visits} />
      </Card>
    </div>
  );
}
