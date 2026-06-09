import clsx from 'clsx';
import type { FilterType } from '@/types';

type TodoFilterProps = {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFilter({ filter, onFilterChange }: TodoFilterProps) {
  return (
    <div className="flex gap-1 bg-surface-2 rounded-xl p-1">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={clsx(
            'flex-1 text-sm py-1.5 rounded-lg transition font-medium',
            filter === f.value
              ? 'bg-primary text-white shadow'
              : 'text-text-muted hover:text-text'
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
