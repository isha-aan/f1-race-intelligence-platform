import { NavLink } from 'react-router-dom';
import { navRoutes } from '../../constants/routes';
import { Gauge, Sparkles, TrendingUp, MapPin, Clock3, LayoutGrid } from 'lucide-react';

const routeIcons: Record<string, React.ComponentType<any>> = {
  Overview: Gauge,
  'Driver Analytics': TrendingUp,
  'Team Analytics': Sparkles,
  'Circuit Intelligence': MapPin,
  'Strategy Center': LayoutGrid,
  'Qualifying Impact': Clock3,
  Insights: Sparkles,
};

export function Sidebar() {
  return (
    <aside className="hidden w-[280px] shrink-0 flex-col space-y-8 rounded-[3rem] border border-white/10 bg-black/40 p-6 shadow-glass lg:flex">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-white/40">F1 Intelligence</p>
        <h1 className="text-3xl font-semibold text-white">Race Command</h1>
        <p className="text-sm leading-6 text-white/60">High-performance season analytics for drivers, teams, tracks, and strategy.</p>
      </div>
      <nav className="space-y-2">
        {navRoutes.map((route) => {
          const Icon = routeIcons[route.label] ?? Gauge;
          return (
            <NavLink
              key={route.path}
              to={route.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-accent/15 text-white shadow-[0_0_0_1px_rgba(255,16,16,0.18)]'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {route.label}
            </NavLink>
          );
        })}
      </nav>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/60">
        <p className="uppercase tracking-[0.25em] text-white/40">Season pulse</p>
        <p className="mt-3 text-lg font-semibold text-white">2025 FIA F1 World Championship</p>
      </div>
    </aside>
  );
}
