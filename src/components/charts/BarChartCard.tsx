import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

interface BarChartCardProps {
  title: string;
  data: Array<Record<string, string | number>>;
  dataKey: string;
  bars: Array<{ key: string; color: string; name: string }>;
}

export function BarChartCard({ title, data, dataKey, bars }: BarChartCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 16, left: -8, bottom: 0 }}>
            <CartesianGrid stroke="#ffffff10" vertical={false} />
            <XAxis dataKey={dataKey} axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
            <Tooltip contentStyle={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.08)' }} />
            <Legend wrapperStyle={{ color: '#9ca3af' }} />
            {bars.map((bar) => (
              <Bar key={bar.key} dataKey={bar.key} name={bar.name} fill={bar.color} radius={[8, 8, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
