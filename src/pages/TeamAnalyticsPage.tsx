import { useState } from 'react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { KpiCard } from '../components/ui/KpiCard';
import { SelectField } from '../components/ui/SelectField';
import { LineChartCard } from '../components/charts/LineChartCard';
import { useSeasonData } from '../hooks/useSeasonData';
import { getConstructorProgression, getTeamAnalytics } from '../services/analytics';

export function TeamAnalyticsPage() {
  const { data, loading, error } = useSeasonData();
  const [selectedTeam, setSelectedTeam] = useState('red_bull');

  if (loading) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-white/70">Loading team analytics...</div>;
  }

  if (error || !data) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-red-500">Unable to load team analytics.</div>;
  }

  const teamOptions = data.teams.map((team) => ({ value: team.teamId, label: team.name }));
  const team = data.teams.find((item) => item.teamId === selectedTeam) ?? data.teams[0];
  const analytics = team ? getTeamAnalytics(data, team.teamId) : null;
  const progression = team ? getConstructorProgression(data, team.teamId) : [];

  return (
    <div className="space-y-8">
      <SectionHeader title="Team Analytics" subtitle="Compare constructors on performance, reliability, and efficiency." />
      <div className="grid gap-6 xl:grid-cols-4">
        <SelectField label="Constructor" value={selectedTeam} options={teamOptions} onChange={setSelectedTeam} />
        <KpiCard label="Total points" value={analytics ? String(analytics.totalPoints) : '0'} />
        <KpiCard label="Wins" value={analytics ? String(analytics.wins) : '0'} />
        <KpiCard label="Podiums" value={analytics ? String(analytics.podiums) : '0'} />
      </div>
      <div className="grid gap-6 xl:grid-cols-4">
        <KpiCard label="Reliability" value={analytics ? `${analytics.reliability}%` : '0%'} />
        <KpiCard label="Efficiency score" value={analytics ? String(analytics.efficiencyScore) : '0'} />
        <KpiCard label="Avg finish" value={analytics ? analytics.avgFinish.toFixed(2) : '0.00'} />
        <KpiCard label="Avg pit stop" value={analytics ? `${analytics.avgPitStop}s` : '0.00s'} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <LineChartCard title="Constructor points progression" data={progression} dataKey="round" lines={[{ key: 'team', color: '#ff3e2c', name: 'Points' }]} />
        <GlassCard title="Efficiency summary">
          <p className="text-sm leading-7 text-white/70">
            {team.name} efficiency is scored on points per race, reliability, and pit stop execution to highlight championship readiness.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
