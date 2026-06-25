import { KpiCard } from '../components/ui/KpiCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { LineChartCard } from '../components/charts/LineChartCard';
import { BarChartCard } from '../components/charts/BarChartCard';
import { useSeasonData } from '../hooks/useSeasonData';
import { getConstructorProgression, getDriverProgression, getInsights, getPodiumDistribution, getSeasonKpis, getWinDistribution } from '../services/analytics';
import { Activity, Clock3, Flag, Trophy, TrendingUp, Zap } from 'lucide-react';

export function OverviewPage() {
  const { data, loading, error } = useSeasonData();

  if (loading) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-white/70">Loading season intelligence...</div>;
  }

  if (error || !data) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-red-500">Unable to load season data.</div>;
  }

  const seasonKpis = getSeasonKpis(data);
  const driver = data.drivers[0];
  const team = data.teams[0];
  const driverProgression = driver ? getDriverProgression(data, driver.driverId) : [];
  const constructorProgression = team ? getConstructorProgression(data, team.teamId) : [];
  const winDistribution = getWinDistribution(data).slice(0, 6);
  const podiumDistribution = getPodiumDistribution(data).slice(0, 6);

  return (
    <div className="space-y-8">
      <SectionHeader title="Season Overview" subtitle="Executive insights and key performance indicators for F1 strategy teams." />
      <div className="grid gap-6 xl:grid-cols-6">
        <KpiCard label="Total races" value={String(seasonKpis.totalRaces)} icon={<Activity />} />
        <KpiCard label="Total drivers" value={String(seasonKpis.totalDrivers)} icon={<Trophy />} />
        <KpiCard label="Total teams" value={String(seasonKpis.totalTeams)} icon={<Flag />} />
        <KpiCard label="Fastest lap" value={seasonKpis.fastestLap} icon={<Zap />} />
        <KpiCard label="Avg pit stop" value={`${seasonKpis.avgPitStopTime}s`} icon={<Clock3 />} />
        <KpiCard label="Total overtakes" value={String(seasonKpis.totalOvertakes)} icon={<TrendingUp />} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <LineChartCard
          title="Top driver points progression"
          data={driverProgression}
          dataKey="round"
          lines={[{ key: 'driver', color: '#e10600', name: 'Driver' }]}
        />
        <LineChartCard
          title="Top constructor points progression"
          data={constructorProgression}
          dataKey="round"
          lines={[{ key: 'team', color: '#ff3e2c', name: 'Team' }]}
        />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <BarChartCard title="Win distribution" data={winDistribution} dataKey="driver" bars={[{ key: 'wins', color: '#e10600', name: 'Wins' }]} />
        <BarChartCard title="Podium distribution" data={podiumDistribution} dataKey="driver" bars={[{ key: 'podiums', color: '#ff3e2c', name: 'Podiums' }]} />
      </div>
      <GlassCard title="Season summary">
        <p className="text-sm leading-7 text-white/70">
          This intelligence report merges qualifying, race, and strategy telemetry to deliver high-fidelity decision support for driver and team performance.
        </p>
      </GlassCard>
    </div>
  );
}
