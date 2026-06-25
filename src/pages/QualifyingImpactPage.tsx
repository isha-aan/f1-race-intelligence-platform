import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { KpiCard } from '../components/ui/KpiCard';

export function QualifyingImpactPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Qualifying Impact" subtitle="Measure how qualifying positions translate into race results." />
      <div className="grid gap-6 xl:grid-cols-4">
        <KpiCard label="Pole conversion" value="76%" />
        <KpiCard label="Avg position gain" value="1.8" />
        <KpiCard label="Qualifying efficiency" value="89%" />
        <KpiCard label="Correlation" value="0.84" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <GlassCard title="Impact note">
          <p className="text-sm leading-7 text-white/70">Front-row starts remain the strongest predictor of top-three results, especially on street circuits.</p>
        </GlassCard>
        <GlassCard title="Trend signal">
          <p className="text-sm leading-7 text-white/70">Average position gains from the midfield provide a clear view of overtaking and strategy execution.</p>
        </GlassCard>
      </div>
    </div>
  );
}
