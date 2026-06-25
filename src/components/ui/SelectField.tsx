interface SelectFieldProps {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}

export function SelectField({ label, value, options, onChange }: SelectFieldProps) {
  return (
    <label className="block text-sm text-white/70">
      <span className="mb-2 block uppercase tracking-[0.2em] text-xs text-white/50">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-3xl border border-white/10 bg-black/60 px-4 py-3 text-white shadow-inner outline-none transition focus:border-accent"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-surface text-white">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
