import { useState } from 'react';
import { CheckCircle2, ArrowRightCircle } from 'lucide-react';
import { PRODUCTION_TRACKER_SAMPLE } from '../../constants/services';

export default function ProductionTracker() {
  const [selectedIdx, setSelectedIdx] = useState(6);
  const activeStage = PRODUCTION_TRACKER_SAMPLE[selectedIdx];

  return (
    <div className="rounded-card border border-white/15 bg-vyora-charcoal p-6 sm:p-8 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
        <div>
          <span className="eyebrow">Live Merchandising Visibility</span>
          <h3 className="mt-1 font-display text-xl font-bold uppercase">
            Sample Order Progress Dashboard
          </h3>
        </div>
        <span className="rounded-btn bg-vyora-green px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
          PO #VG-2026-418
        </span>
      </div>

      <div className="mt-6 space-y-2.5">
        {PRODUCTION_TRACKER_SAMPLE.map((item, idx) => {
          const isCompleted = item.status === 'completed';
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={item.stage}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`w-full flex items-center justify-between gap-4 rounded-btn border px-4 py-3 text-left transition-all ${
                isSelected
                  ? 'border-vyora-gold bg-white/10'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-3">
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-vyora-gold shrink-0" />
                ) : (
                  <ArrowRightCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em]">
                  {item.stage}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-white/55 hidden sm:inline">{item.date}</span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 rounded-btn ${
                    isCompleted
                      ? 'bg-vyora-gold/20 text-vyora-gold'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {isCompleted ? 'Done' : 'In Progress'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-btn bg-black/40 border border-white/10 p-4">
        <p className="text-[11px] uppercase tracking-[0.16em] text-vyora-gold font-semibold">
          {activeStage.stage} — {activeStage.date}
        </p>
        <p className="mt-1 text-sm text-white/80">{activeStage.detail}</p>
      </div>
    </div>
  );
}

