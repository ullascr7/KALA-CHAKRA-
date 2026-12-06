import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE_STAGES } from '../data/cosmologyData';

export function InteractiveTimeline() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStage = TIMELINE_STAGES[activeIndex] ?? TIMELINE_STAGES[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : TIMELINE_STAGES.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < TIMELINE_STAGES.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="timeline" className="relative z-10 py-20 lg:py-28 border-b border-amber-200/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-amber-300 mb-2">
              02. Sequential Cosmic Progression
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3" style={{ textWrap: 'balance' }}>
              Interactive Yuga &amp; Cosmic Timeline
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Select any stage along the concentric march of Hindu time—from the four Yugas to an entire lifetime of Brahma.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous timeline stage"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B1026] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-amber-300/50 hover:text-amber-200 transition-colors cursor-pointer min-h-[40px]"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next timeline stage"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B1026] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-amber-300/50 hover:text-amber-200 transition-colors cursor-pointer min-h-[40px]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clickable 7-Stage Horizontal Timeline Rail */}
        <div className="relative mb-8">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-8 right-8 h-px bg-slate-800"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {TIMELINE_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    borderColor: isSelected ? stage.accentColor : 'rgba(30, 41, 59, 0.9)',
                    backgroundColor: isSelected ? 'rgba(15, 23, 52, 0.95)' : '#090E23',
                  }}
                  className="group relative flex flex-col items-start lg:items-center lg:text-center rounded-xl border p-3.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <div className="flex items-center gap-2 lg:flex-col lg:gap-1.5 mb-1.5">
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-full font-mono-num text-[11px] font-bold transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: isSelected ? stage.accentColor : 'rgba(148, 163, 184, 0.14)',
                        color: isSelected ? '#060918' : '#CBD5E1',
                      }}
                    >
                      {stage.order}
                    </span>
                    <span className="text-[11px] font-mono-num text-slate-400">
                      {stage.durationLabel}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Detailed Exhibition Card */}
        <div
          key={activeStage.id}
          className="rounded-2xl border bg-[#0B1026]/95 p-6 sm:p-8 transition-opacity duration-200"
          style={{ borderColor: `${activeStage.accentColor}55` }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Primary Narrative */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-mono-num font-semibold" style={{ color: activeStage.accentColor }}>
                  Stage {activeStage.order} of 07
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeStage.sanskrit}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {activeStage.name}
              </h3>

              <p className="text-base text-slate-200 leading-relaxed">
                {activeStage.description}
              </p>

              <div className="pt-2">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-2.5">
                  Related Traditional Concepts
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-amber-200/90">
                  {activeStage.traditionalConcepts.map((concept, i) => (
                    <span key={concept} className="inline-flex items-center gap-2">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-slate-600">
                          /
                        </span>
                      )}
                      <span>{concept}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Structured Metrics Column */}
            <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#070B1D] p-5 sm:p-6">
              <dl className="divide-y divide-slate-800/80">
                <div className="pb-4">
                  <dt className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                    Traditional Duration
                  </dt>
                  <dd className="font-mono-num text-lg font-semibold text-white">
                    {activeStage.durationLabel}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                    Equivalent Human Years
                  </dt>
                  <dd
                    className="font-mono-num text-xl sm:text-2xl font-bold"
                    style={{ color: activeStage.accentColor }}
                  >
                    {activeStage.humanYearsFormatted}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                    Position in the Larger Cycle
                  </dt>
                  <dd className="text-sm text-slate-200 leading-relaxed">
                    {activeStage.positionInCycle}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
