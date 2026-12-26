import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { PREVENTION_ITEMS, type PreventionItem } from '../data/fieldData';

type StageFilter = 'All' | PreventionItem['stage'];
const STAGES: StageFilter[] = [
  'All',
  'Daily Checks',
  'Water & Spacing',
  'Seeds & Soil',
  'Season End',
];

const STORAGE_KEY = 'fieldguard_prevention_checked_v1';

export function PreventionView() {
  const [stage, setStage] = useState<StageFilter>('All');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return ['daily-lower-leaves', 'water-morning'];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const visibleItems = useMemo(() => {
    if (stage === 'All') return PREVENTION_ITEMS;
    return PREVENTION_ITEMS.filter((item) => item.stage === stage);
  }, [stage]);

  const completedCount = checkedIds.length;
  const totalCount = PREVENTION_ITEMS.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="flex flex-col gap-6 anim-fade-rise">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-body text-label-md text-[#005127]">
            Field Hygiene
          </span>
          <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-[#161E13] text-balance">
            How to Prevent
          </h1>
          <p className="font-body text-body-lg text-[#404940] max-w-prose">
            Simple daily and seasonal habits to keep leaves dry, clean, and protected.
          </p>
        </div>

        <button
          type="button"
          onClick={resetChecklist}
          disabled={completedCount === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-[#707A6F] bg-white text-[#005127] hover:bg-[#EDF7E5] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span className="font-body text-label-lg">Clear Checks</span>
        </button>
      </div>

      {/* Progress Summary Card */}
      <div className="bg-white rounded-[16px] p-6 border border-[#BFC9BD] flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-headline text-headline-md text-[#161E13]">
              Season Checklist
            </span>
            <span className="font-mono text-mono-sm text-[#404940] tabular-nums">
              {completedCount} of {totalCount} done
            </span>
          </div>
          <span className="font-mono text-mono-sm text-[#005127] font-semibold tabular-nums">
            {pct}%
          </span>
        </div>

        <div
          className="w-full h-2.5 rounded-full bg-[#E2EBD9] overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Prevention checklist progress"
        >
          <div
            className="h-full bg-[#005127] rounded-full transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label="Filter by stage">
          {STAGES.map((item) => {
            const active = stage === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setStage(item)}
                aria-pressed={active}
                className={
                  active
                    ? 'px-4 py-2 rounded-full bg-[#005127] text-white font-body text-label-md whitespace-nowrap cursor-pointer transition-colors'
                    : 'px-4 py-2 rounded-full bg-[#EDF7E5] text-[#161E13] border border-[#BFC9BD] hover:bg-[#E8F1DF] font-body text-label-md whitespace-nowrap cursor-pointer transition-colors'
                }
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Checklist Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleItems.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={checked}
              className={
                checked
                  ? 'text-left bg-[#EDF7E5] rounded-[16px] p-5 border border-[#005127] flex items-start gap-4 transition-colors cursor-pointer'
                  : 'text-left bg-white rounded-[16px] p-5 border border-[#BFC9BD] hover:bg-[#EDF7E5]/60 flex items-start gap-4 transition-colors cursor-pointer'
              }
            >
              <span
                className={
                  checked
                    ? 'mt-0.5 w-6 h-6 rounded-[6px] bg-[#005127] text-white flex items-center justify-center shrink-0'
                    : 'mt-0.5 w-6 h-6 rounded-[6px] border border-[#707A6F] bg-white flex items-center justify-center shrink-0'
                }
                aria-hidden="true"
              >
                {checked && <Check className="w-4 h-4" strokeWidth={2.5} />}
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-body text-label-sm text-[#005127]">
                  {item.stage}
                </span>
                <span
                  className={`font-body text-title-md text-[#161E13] ${
                    checked ? 'line-through decoration-[#005127]/60' : ''
                  }`}
                >
                  {item.title}
                </span>
                <span className="font-body text-body-md text-[#404940]">
                  {item.detail}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
