import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { KpiCard } from '../components/ui/KpiCard';

export function CircuitAnalyticsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Circuit Intelligence" subtitle="Track performance and overtaking potential across the calendar." />
      <div className="grid gap-6 xl:grid-cols-4">
        <KpiCard label="Fastest lap" value="1:28.965" />
        <KpiCard label="Avg speed" value="245 km/h" />
        <KpiCard label="Overtaking score" value="8.9" />
        <KpiCard label="Track reliability" value="94%" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <GlassCard title="Track classifications">
          <p className="text-sm leading-7 text-white/70">Evaluate street circuits, high-speed venues, and technical layouts across team-specific performance profiles.</p>
        </GlassCard>
        <GlassCard title="Heatmap signal">
          <p className="text-sm leading-7 text-white/70">Overtaking potential and tire degradation drive strategy selection for each circuit type.</p>
        </GlassCard>
      </div>
    </div>
  );
}
