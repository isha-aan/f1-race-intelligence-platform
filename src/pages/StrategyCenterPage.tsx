import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { KpiCard } from '../components/ui/KpiCard';

export function StrategyCenterPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Strategy Center" subtitle="Analyze tire and pit sequence impact on winning outcomes." />
      <div className="grid gap-6 xl:grid-cols-4">
        <KpiCard label="Avg stops" value="2.1" />
        <KpiCard label="Win rate" value="61%" />
        <KpiCard label="Pit efficiency" value="21.8s" />
        <KpiCard label="Compound diversity" value="3" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <GlassCard title="Primary strategy">
          <p className="text-sm leading-7 text-white/70">Track-specific compounds and stop timing determine the highest-probability podium sequences.</p>
        </GlassCard>
        <GlassCard title="Pit stop trends">
          <p className="text-sm leading-7 text-white/70">Pit stop performance is a major differential for constructor championship execution.</p>
        </GlassCard>
      </div>
    </div>
  );
}
