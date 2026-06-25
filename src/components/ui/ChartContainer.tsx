import { ReactNode } from 'react';

interface ChartContainerProps {
  title: string;
  description?: string;
  children: ReactNode;
  onExport?: () => void;
}

export function ChartContainer({ title, description, children, onExport }: ChartContainerProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {description ? <p className="mt-1 text-sm text-white/60">{description}</p> : null}
        </div>
        {onExport ? (
          <button
            onClick={onExport}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-accent/10"
          >
            Export JSON
          </button>
        ) : null}
      </div>
      <div className="h-[320px]">{children}</div>
    </div>
  );
}
