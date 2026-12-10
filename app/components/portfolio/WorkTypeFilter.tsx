'use client';

import { WORK_TAGS, type WorkTag } from '../../../lib/workTags';

export type WorkFilter = 'All' | WorkTag;

const OPTIONS: WorkFilter[] = ['All', ...WORK_TAGS];

export default function WorkTypeFilter({
  theme,
  value,
  onChange,
  compact = false,
}: {
  theme: string;
  value: WorkFilter;
  onChange: (next: WorkFilter) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap gap-1.5 ${compact ? 'mb-3' : 'mb-4'}`}
      role="tablist"
      aria-label="Filter projects by type"
    >
      {OPTIONS.map((option) => {
        const isActive = value === option;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={`rounded-full font-medium transition-colors ${
              compact ? 'text-[10px] px-2 py-0.5' : 'text-[11px] px-2.5 py-1'
            } ${
              isActive
                ? theme === 'dark'
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-900 text-white'
                : theme === 'dark'
                  ? 'bg-gray-800/70 text-gray-300 hover:bg-gray-700'
                  : 'bg-white/70 text-gray-600 hover:bg-gray-100 border border-gray-200/80'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
