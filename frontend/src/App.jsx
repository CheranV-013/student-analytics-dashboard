import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import SitesPage from './pages/SitesPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import MapPage from './pages/MapPage.jsx';
import LivePage from './pages/LivePage.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex bg-mist">
      <Sidebar />
      <main className="flex-1 px-10 py-8">
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/sites" element={<SitesPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/live" element={<LivePage />} />
        </Routes>
      </main>
    </div>
  );
}
