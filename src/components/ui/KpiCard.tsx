import { ReactNode } from 'react';

interface KpiCardProps {
  label: string;
  value: string;
  trend?: string;
  icon?: ReactNode;
}

export function KpiCard({ label, value, trend, icon }: KpiCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-white/60">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
        </div>
        {icon ? <div className="text-accent text-3xl">{icon}</div> : null}
      </div>
      {trend ? <p className="mt-4 text-sm text-white/60">{trend}</p> : null}
    </div>
  );
}
