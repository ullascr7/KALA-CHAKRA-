import { useState } from 'react';
import { BarChart3, Scale } from 'lucide-react';
import { SCALE_COMPARISON_ITEMS } from '../data/cosmologyData';

const MAX_LOG = Math.log10(311_040_000_000_000); // ~14.4928

const LOG_TICKS = [
  { exp: 0, label: '1 yr' },
  { exp: 2, label: '100' },
  { exp: 4, label: '10K' },
  { exp: 6, label: '1M' },
  { exp: 8, label: '100M' },
  { exp: 10, label: '10B' },
  { exp: 12, label: '1T' },
  { exp: 14, label: '100T' },
];

export function CosmicScaleComparison() {
  const [selectedId, setSelectedId] = useState<string>('brahma_day');
  const [compareAId, setCompareAId] = useState<string>('year_1');
  const [compareBId, setCompareBId] = useState<string>('brahma_day');

  const selectedItem =
    SCALE_COMPARISON_ITEMS.find((item) => item.id === selectedId) ??
    SCALE_COMPARISON_ITEMS[0];

  const itemA =
    SCALE_COMPARISON_ITEMS.find((item) => item.id === compareAId) ??
    SCALE_COMPARISON_ITEMS[0];
  const itemB =
    SCALE_COMPARISON_ITEMS.find((item) => item.id === compareBId) ??
    SCALE_COMPARISON_ITEMS[5];

  const ratio = itemB.years / itemA.years;
  const formattedRatio =
    ratio >= 1
      ? `${ratio.toLocaleString('en-US', { maximumFractionDigits: 2 })}×`
      : `1 / ${(1 / ratio).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

  return (
    <section id="comparison" className="relative z-10 py-20 lg:py-28 border-b border-amber-200/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-300 mb-2">
            05. Logarithmic Magnitude Explorer
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3" style={{ textWrap: 'balance' }}>
            Can You Imagine This Much Time?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Brahma’s lifespan is over <span className="font-mono-num text-amber-300 font-semibold">311 trillion</span> times longer than a single human year. On a linear chart, human history would vanish below a single pixel—so this explorer uses a <strong className="text-white">logarithmic (base-10)</strong> scale where each equal step represents a <span className="font-mono-num text-amber-200">10×</span> leap in time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: Logarithmic Scale Visualization */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-[#0B1026]/95 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <BarChart3 className="h-4 w-4" />
                <span>Logarithmic Time Scale (log₁₀ of Human Years)</span>
              </div>
              <span className="text-xs text-slate-400">Click any bar to inspect</span>
            </div>

            {/* Logarithmic Axis Header */}
            <div className="hidden sm:block relative h-6 border-b border-slate-800 text-[11px] font-mono-num text-slate-400">
              {LOG_TICKS.map((tick) => {
                const leftPct = (tick.exp / MAX_LOG) * 100;
                return (
                  <div
                    key={tick.exp}
                    style={{ left: `${leftPct}%` }}
                    className="absolute bottom-1 -translate-x-1/2 flex flex-col items-center"
                  >
                    <span>{tick.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Bars */}
            <div className="space-y-3.5">
              {SCALE_COMPARISON_ITEMS.map((item) => {
                const isSelected = item.id === selectedId;
                // Keep 1 human year (log10=0) visible at 4% baseline width, scaling linearly in log10 space up to 100%
                const widthPercent = 4 + (item.log10Value / MAX_LOG) * 96;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isSelected
                        ? 'border-amber-400/70 bg-white/[0.05]'
                        : 'border-slate-800/80 bg-[#070B1D] hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <div>
                        <span className="text-sm font-semibold text-white">
                          {item.label}
                        </span>
                        <span className="ml-2 text-xs text-slate-400 hidden sm:inline">
                          {item.sublabel}
                        </span>
                      </div>
                      <span
                        className="font-mono-num text-xs sm:text-sm font-semibold"
                        style={{ color: item.accentHex }}
                      >
                        {item.formattedYears}
                      </span>
                    </div>

                    <div className="h-3 w-full rounded-full bg-[#050816] overflow-hidden border border-slate-800/80">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${widthPercent.toFixed(2)}%`,
                          backgroundColor: item.accentHex,
                        }}
                      />
                    </div>

                    <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono-num text-slate-400">
                      <span>Order of magnitude: 10^{item.log10Value.toFixed(2)}</span>
                      <span>{item.category} Scale</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 4 Cols: Selected Scale Detail + Pairwise Ratio Calculator */}
          <div className="lg:col-span-4 space-y-6">
            {/* Selected Milestone Insight */}
            <div
              className="rounded-2xl border bg-[#0B1026]/95 p-6 space-y-3"
              style={{ borderColor: `${selectedItem.accentHex}55` }}
            >
              <p className="text-xs font-mono-num uppercase tracking-wider" style={{ color: selectedItem.accentHex }}>
                {selectedItem.category} Milestone
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                {selectedItem.label}
              </h3>
              <p className="font-mono-num text-base font-semibold text-amber-200">
                {selectedItem.formattedYears}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedItem.contextNote}
              </p>
            </div>

            {/* Pairwise Ratio Calculator */}
            <div className="rounded-2xl border border-slate-800 bg-[#0B1026]/95 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Scale className="h-4 w-4" />
                <span>Compare Any Two Scales</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="compare-a" className="block text-xs text-slate-400 mb-1">
                    Smaller / Reference Duration
                  </label>
                  <select
                    id="compare-a"
                    value={compareAId}
                    onChange={(e) => setCompareAId(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-[#070B1D] px-3 py-2 text-xs sm:text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    {SCALE_COMPARISON_ITEMS.map((it) => (
                      <option key={it.id} value={it.id}>
                        {it.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="compare-b" className="block text-xs text-slate-400 mb-1">
                    Target Cosmic Duration
                  </label>
                  <select
                    id="compare-b"
                    value={compareBId}
                    onChange={(e) => setCompareBId(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-[#070B1D] px-3 py-2 text-xs sm:text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    {SCALE_COMPARISON_ITEMS.map((it) => (
                      <option key={it.id} value={it.id}>
                        {it.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-amber-300/25 bg-[#070B1D] p-4 space-y-1.5">
                <span className="text-xs text-slate-400">Multiplicative Ratio</span>
                <div className="font-mono-num text-2xl font-bold text-amber-300 break-words">
                  {formattedRatio}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {itemB.label} is{' '}
                  <strong className="text-white">{formattedRatio}</strong> the duration of{' '}
                  {itemA.label}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
