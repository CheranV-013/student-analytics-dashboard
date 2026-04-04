import { NavLink } from 'react-router-dom';
import { Activity, LayoutDashboard, MapPin, Radar, LineChart } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/sites', label: 'Sites', icon: Radar },
  { to: '/analytics', label: 'Analytics', icon: LineChart },
  { to: '/map', label: 'Map', icon: MapPin },
  { to: '/live', label: 'Live Feed', icon: Activity }
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white/70 backdrop-blur">
      <div className="p-6">
        <h1 className="text-xl font-semibold text-ink">Direct Link Monitor</h1>
        <p className="text-sm text-slate mt-1">Intrusion Detection Dashboard</p>
      </div>
      <nav className="px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-accentLight text-accent'
                    : 'text-slate hover:bg-slate-100 hover:text-ink'
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      <div className="px-6 py-8 text-xs text-slate">
        Tracking works only when the embedded script runs on your site.
      </div>
    </aside>
  );
}
