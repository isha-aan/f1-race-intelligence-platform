import { ReactNode } from 'react';

interface InsightCardProps {
  title: string;
  description: string;
  value: string;
  icon?: ReactNode;
}

export function InsightCard({ title, description, value, icon }: InsightCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass transition hover:-translate-y-1 hover:border-accent/30">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-white/60">{title}</p>
          <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
        </div>
        {icon ? <div className="text-accent text-2xl">{icon}</div> : null}
      </div>
      <p className="mt-4 text-sm leading-6 text-white/60">{description}</p>
    </div>
  );
}
