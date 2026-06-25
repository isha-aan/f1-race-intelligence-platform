import { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { KpiCard } from '../components/ui/KpiCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SelectField } from '../components/ui/SelectField';
import { LineChartCard } from '../components/charts/LineChartCard';
import { useSeasonData } from '../hooks/useSeasonData';
import { getDriverAnalytics, getDriverProgression } from '../services/analytics';

export function DriverAnalyticsPage() {
  const { data, loading, error } = useSeasonData();
  const [selectedDriver, setSelectedDriver] = useState('max_verstappen');

  if (loading) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-white/70">Loading driver analytics...</div>;
  }

  if (error || !data) {
    return <div className="rounded-3xl bg-white/5 p-10 text-center text-red-500">Unable to load driver analytics.</div>;
  }

  const driverOptions = data.drivers.map((driver) => ({ value: driver.driverId, label: driver.name }));
  const driver = data.drivers.find((item) => item.driverId === selectedDriver) ?? data.drivers[0];
  const analytics = driver ? getDriverAnalytics(data, driver.driverId) : null;
  const progression = driver ? getDriverProgression(data, driver.driverId) : [];

  return (
    <div className="space-y-8">
      <SectionHeader title="Driver Analytics" subtitle="Assess driver output, consistency, and racecraft." />
      <div className="grid gap-6 xl:grid-cols-4">
        <SelectField label="Driver" value={selectedDriver} options={driverOptions} onChange={setSelectedDriver} />
        <KpiCard label="Wins" value={String(analytics?.wins ?? 0)} />
        <KpiCard label="Podiums" value={String(analytics?.podiums ?? 0)} />
        <KpiCard label="Avg finish" value={analytics ? analytics.avgFinish.toFixed(2) : '0.00'} />
      </div>
      <div className="grid gap-6 xl:grid-cols-4">
        <KpiCard label="Avg qualifying" value={analytics ? analytics.avgQualifying.toFixed(2) : '0.00'} />
        <KpiCard label="Position gains" value={String(analytics?.positionsGained ?? 0)} />
        <KpiCard label="Fastest laps" value={String(analytics?.fastestLaps ?? 0)} />
        <KpiCard label="Consistency score" value={analytics ? `${analytics.consistencyScore}` : '0'} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <LineChartCard title="Driver points progression" data={progression} dataKey="round" lines={[{ key: 'driver', color: '#e10600', name: 'Points' }]} />
        <GlassCard title="Racecraft summary">
          <p className="text-sm leading-7 text-white/70">
            {driver.name} is analyzed across finish variance, qualifying performance, and position gains to reveal racecraft strength.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
