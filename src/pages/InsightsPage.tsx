import { GlassCard } from '../components/ui/GlassCard';
import { InsightCard } from '../components/ui/InsightCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useSeasonData } from '../hooks/useSeasonData';
import { getInsights } from '../services/analytics';
import { ShieldCheck } from 'lucide-react';

export function InsightsPage() {
  const { data, loading, error } = useSeasonData();

  if (loading) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-white/70">Building strategic insights...</div>;
  }

  if (error || !data) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-red-500">Unable to load insights.</div>;
  }

  const insights = getInsights(data);

  return (
    <div className="space-y-8">
      <SectionHeader title="Insights" subtitle="Automated season intelligence built from normalized performance metrics." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {insights.map((insight) => (
          <InsightCard
            key={insight.title}
            title={insight.title}
            description={insight.description}
            value={insight.value}
            icon={<ShieldCheck />}
          />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <GlassCard title="Analytics engine">
          <p className="text-sm leading-7 text-white/70">
            Insights are derived from driver consistency, racecraft, team efficiency, and track performance formulas built for the full season.
          </p>
        </GlassCard>
        <GlassCard title="Strategic signal">
          <p className="text-sm leading-7 text-white/70">
            The platform surfaces the strongest performance patterns for drivers and teams across the championship schedule.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
