import { useState, useEffect } from 'react';
import { Clock, Layers, Sun, Moon, Info } from 'lucide-react';
import {
  HUMAN_TIME_UNITS,
  YUGAS,
  BRAHMA_TIME_STEPS,
  YugaInfo,
} from '../data/cosmologyData';

type ExplorerLevel = 1 | 2 | 3 | 4;

const LEVELS: { id: ExplorerLevel; label: string; title: string }[] = [
  { id: 1, label: 'Level 01', title: 'Human Time' },
  { id: 2, label: 'Level 02', title: 'Yuga Time' },
  { id: 3, label: 'Level 03', title: 'Brahma Time' },
  { id: 4, label: 'Level 04', title: 'Cosmic Cycles' },
];

export function CosmicExplorer() {
  const [activeLevel, setActiveLevel] = useState<ExplorerLevel>(1);
  const [selectedHumanUnitId, setSelectedHumanUnitId] = useState<string>('second');
  const [selectedYugaId, setSelectedYugaId] = useState<YugaInfo['id']>('satya');
  const [brahmaStepIdx, setBrahmaStepIdx] = useState<number>(1);
  const [brahmaPhase, setBrahmaPhase] = useState<'day' | 'night'>('day');
  const [selectedCycleRole, setSelectedCycleRole] = useState<'brahma' | 'vishnu' | 'shiva'>('brahma');
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedHumanUnit =
    HUMAN_TIME_UNITS.find((u) => u.id === selectedHumanUnitId) ?? HUMAN_TIME_UNITS[0];
  const selectedYuga = YUGAS.find((y) => y.id === selectedYugaId) ?? YUGAS[0];
  const activeBrahmaStep = BRAHMA_TIME_STEPS[brahmaStepIdx] ?? BRAHMA_TIME_STEPS[0];

  const secondsElapsedToday =
    now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const pranasToday = Math.floor(secondsElapsedToday / 4);
  const ghatikasToday = (secondsElapsedToday / 1440).toFixed(2);

  return (
    <section id="explorer" className="relative z-10 py-20 lg:py-28 border-b border-amber-200/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-300 mb-2">
            01. Interactive Digital Planetarium
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4" style={{ textWrap: 'balance' }}>
            Cosmic Time Explorer
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Ascend through four progressive scales of existence—from the pulse of a single human second to the four Yugas, Brahma’s vast Kalpa calendar, and the philosophical cycles of cosmic transformation.
          </p>
        </div>

        {/* Level Selector Tabs */}
        <div
          role="tablist"
          aria-label="Cosmic Time Explorer Levels"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {LEVELS.map((lvl) => {
            const isActive = activeLevel === lvl.id;
            return (
              <button
                key={lvl.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveLevel(lvl.id)}
                className={`flex flex-col items-start rounded-xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isActive
                    ? 'border-amber-400/70 bg-amber-400/12 text-white'
                    : 'border-slate-800 bg-[#0B1026]/80 text-slate-300 hover:border-amber-200/30 hover:bg-[#0F1633]'
                }`}
              >
                <span
                  className={`text-[11px] font-mono-num uppercase tracking-wider mb-0.5 ${
                    isActive ? 'text-amber-300' : 'text-slate-400'
                  }`}
                >
                  {lvl.label}
                </span>
                <span className="text-sm sm:text-base font-semibold whitespace-nowrap">
                  {lvl.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* LEVEL 1: HUMAN TIME */}
        {activeLevel === 1 && (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1026]/90 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Stage: Live Human & Vedic Time Readout */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-xl border border-amber-200/15 bg-[#070B1D] p-6">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span className="flex items-center gap-2 text-amber-300 font-medium">
                      <Clock className="h-4 w-4" />
                      <span>Human Earth Time</span>
                    </span>
                    <span className="font-mono-num">Local Solar Cycle</span>
                  </div>
                  <div className="font-mono-num text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-4">
                    {now.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })}
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs">
                    <div>
                      <p className="text-slate-400">Pranas Elapsed Today</p>
                      <p className="font-mono-num text-base font-semibold text-amber-200">
                        {pranasToday.toLocaleString()}
                      </p>
                      <p className="text-[11px] text-slate-500">1 Prana ≈ 4 seconds</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Ghatikas Elapsed Today</p>
                      <p className="font-mono-num text-base font-semibold text-amber-200">
                        {ghatikasToday} / 60
                      </p>
                      <p className="text-[11px] text-slate-500">1 Ghatika = 24 minutes</p>
                    </div>
                  </div>
                </div>

                {/* Selected Human Unit Detail */}
                <div className="rounded-xl border border-slate-800 bg-[#070B1D]/80 p-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {selectedHumanUnit.name}
                    </h3>
                    <span className="text-xs text-amber-300 font-medium">
                      {selectedHumanUnit.sanskrit}
                    </span>
                  </div>
                  <p className="font-mono-num text-sm text-amber-200/90">
                    {selectedHumanUnit.relation}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedHumanUnit.traditionalNote}
                  </p>
                </div>
              </div>

              {/* Right Interactive Grid: 6 Human Time Scales */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Six Foundational Units of Human Time
                  </h3>
                  <span className="text-xs text-slate-400">Click any unit to inspect</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {HUMAN_TIME_UNITS.map((unit) => {
                    const isSelected = unit.id === selectedHumanUnit.id;
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => setSelectedHumanUnitId(unit.id)}
                        className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          isSelected
                            ? 'border-amber-400/70 bg-amber-400/10'
                            : 'border-slate-800 bg-[#080D22] hover:border-slate-700 hover:bg-[#0D1432]'
                        }`}
                      >
                        <div className="flex w-full items-baseline justify-between gap-2 mb-1">
                          <span className="text-base font-semibold text-white">
                            {unit.name}
                          </span>
                          <span className="font-mono-num text-xs text-amber-300">
                            {unit.seconds.toLocaleString()} s
                          </span>
                        </div>
                        <span className="text-xs text-slate-400 mb-2">
                          {unit.sanskrit}
                        </span>
                        <span className="text-xs text-slate-300 line-clamp-2">
                          {unit.relation}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEVEL 2: YUGA TIME */}
        {activeLevel === 2 && (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1026]/90 p-6 sm:p-8 space-y-8">
            {/* Proportional Sequence Bar */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Sequence of the Four Yugas (1 Mahayuga = 4,320,000 Human Years)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Click any Yuga block below to inspect its duration, divine-year calculation, and distinct traditional character.
                  </p>
                </div>
                <span className="font-mono-num text-sm text-amber-300">
                  Ratio 4 : 3 : 2 : 1
                </span>
              </div>

              {/* Interactive Proportional Bar */}
              <div className="flex h-14 w-full overflow-hidden rounded-xl border border-slate-700/80 bg-[#060918]">
                {YUGAS.map((yuga) => {
                  const isSelected = yuga.id === selectedYuga.id;
                  return (
                    <button
                      key={yuga.id}
                      type="button"
                      onClick={() => setSelectedYugaId(yuga.id)}
                      style={{
                        width: `${yuga.percentageOfMahayuga}%`,
                        backgroundColor: isSelected ? yuga.accentHex : `${yuga.accentHex}33`,
                      }}
                      className={`flex flex-col items-center justify-center px-2 border-r border-[#060918] last:border-r-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isSelected ? 'text-slate-950 font-bold' : 'text-slate-100 hover:brightness-125'
                      }`}
                    >
                      <span className="text-xs sm:text-sm truncate max-w-full">
                        {yuga.name.replace(' Yuga', '')}
                      </span>
                      <span className="font-mono-num text-[11px] opacity-90">
                        {yuga.percentageOfMahayuga}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Four Yuga Identity Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {YUGAS.map((yuga) => {
                const isSelected = yuga.id === selectedYuga.id;
                return (
                  <button
                    key={yuga.id}
                    type="button"
                    onClick={() => setSelectedYugaId(yuga.id)}
                    style={{
                      borderColor: isSelected ? yuga.accentHex : 'rgba(30, 41, 59, 0.9)',
                      backgroundColor: isSelected ? yuga.surfaceTint : '#070B1E',
                    }}
                    className="flex flex-col items-start rounded-xl border p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div className="flex w-full items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono-num" style={{ color: yuga.accentHex }}>
                        {yuga.devanagari}
                      </span>
                      {/* Dharma Pillars Visual */}
                      <div className="flex items-center gap-1" aria-label={`${yuga.dharmaPillars} pillars of Dharma`}>
                        {[1, 2, 3, 4].map((pillar) => (
                          <span
                            key={pillar}
                            className="h-3.5 w-1.5 rounded-xs"
                            style={{
                              backgroundColor:
                                pillar <= yuga.dharmaPillars
                                  ? yuga.accentHex
                                  : 'rgba(148, 163, 184, 0.2)',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <h4 className="font-display text-lg font-bold text-white mb-1">
                      {yuga.name}
                    </h4>
                    <p className="font-mono-num text-sm font-semibold mb-2" style={{ color: yuga.accentHex }}>
                      {yuga.humanYears.toLocaleString()} yrs
                    </p>
                    <p className="text-xs text-slate-400">
                      {yuga.divineYears.toLocaleString()} divine years
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Yuga Deep Inspection Panel */}
            <div
              className="rounded-xl border p-6"
              style={{
                borderColor: selectedYuga.borderTint,
                backgroundColor: selectedYuga.surfaceTint,
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <span style={{ color: selectedYuga.accentHex }} className="font-semibold">
                      {selectedYuga.traditionalSymbol}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedYuga.sanskritName}</span>
                  </div>
                  <h4 className="font-display text-2xl font-bold text-white">
                    {selectedYuga.name} ({selectedYuga.devanagari})
                  </h4>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {selectedYuga.summary}
                  </p>
                  <p className="text-xs text-slate-400">{selectedYuga.sandhyaNote}</p>
                </div>
                <div className="lg:col-span-5 rounded-lg border border-white/10 bg-[#060918]/70 p-4 space-y-2.5">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Traditional Computation
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    {selectedYuga.characteristics.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: selectedYuga.accentHex }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEVEL 3: BRAHMA TIME */}
        {activeLevel === 3 && (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1026]/90 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Animated Cosmic Kalpa Visualization */}
              <div className="lg:col-span-5 flex flex-col items-center space-y-5">
                <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-amber-300/25 bg-[#060918]">
                  {/* Day / Night Split Ring */}
                  <div
                    className={`absolute inset-3 rounded-full border-2 transition-colors duration-300 ${
                      brahmaPhase === 'day'
                        ? 'border-amber-400/70 shadow-[0_0_40px_rgba(245,208,97,0.16)]'
                        : 'border-violet-400/70 shadow-[0_0_40px_rgba(167,139,250,0.16)]'
                    }`}
                  />
                  {/* Orbiting Mahayuga Marker */}
                  <div className="animate-orbit-inner absolute inset-0">
                    <span
                      className={`absolute top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full ${
                        brahmaPhase === 'day' ? 'bg-amber-300' : 'bg-violet-300'
                      }`}
                    />
                  </div>
                  <div className="relative z-10 text-center px-6">
                    <div className="mb-2 flex justify-center">
                      {brahmaPhase === 'day' ? (
                        <Sun className="h-8 w-8 text-amber-300" />
                      ) : (
                        <Moon className="h-8 w-8 text-violet-300" />
                      )}
                    </div>
                    <p className="font-display text-lg font-bold text-white">
                      {brahmaPhase === 'day' ? 'Day of Brahma' : 'Night of Brahma'}
                    </p>
                    <p className="font-mono-num text-xs text-amber-200 mt-1">
                      1,000 Mahayugas
                    </p>
                    <p className="font-mono-num text-sm font-semibold text-slate-200 mt-0.5">
                      4.32 Billion Years
                    </p>
                  </div>
                </div>

                {/* Day / Night Phase Switcher */}
                <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#060918] p-1">
                  <button
                    type="button"
                    onClick={() => setBrahmaPhase('day')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      brahmaPhase === 'day'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    <span>Kalpa Day (Manifest)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrahmaPhase('night')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      brahmaPhase === 'night'
                        ? 'bg-violet-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>Kalpa Night (Unmanifest)</span>
                  </button>
                </div>
              </div>

              {/* Right Interactive Brahma Hierarchy Ladder */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  Architecture of Brahma’s Cosmic Time
                </h3>
                <div className="space-y-2.5">
                  {BRAHMA_TIME_STEPS.map((step, idx) => {
                    const isSelected = idx === brahmaStepIdx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setBrahmaStepIdx(idx)}
                        className={`w-full rounded-xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          isSelected
                            ? 'border-amber-400/70 bg-amber-400/10'
                            : 'border-slate-800 bg-[#070B1E] hover:border-slate-700'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-semibold text-white text-sm sm:text-base">
                            {step.title}
                          </span>
                          <span className="font-mono-num text-xs sm:text-sm font-semibold text-amber-300">
                            {step.shortText}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-1.5">
                            <p className="font-mono-num text-xs text-amber-200">
                              {step.valueText} · {step.formula}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {step.explanation}
                            </p>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEVEL 4: COSMIC CYCLES */}
        {activeLevel === 4 && (
          <div className="rounded-2xl border border-slate-800 bg-[#0B1026]/90 p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  id: 'brahma' as const,
                  role: 'Srishti · Creation & Manifestation',
                  deity: 'Brahma',
                  accent: '#F5D061',
                  summary:
                    'Initiates cosmic differentiation at the dawn of each Kalpa, manifesting space, elements, and living forms out of latent potentiality.',
                  cycleNote:
                    'Associated directly with the Kalpa Day-Night cycle and the 100-Brahma-year lifespan (311.04 trillion human years).',
                },
                {
                  id: 'vishnu' as const,
                  role: 'Sthiti · Preservation & Continuity',
                  deity: 'Vishnu',
                  accent: '#60A5FA',
                  summary:
                    'Sustains cosmic order (Rta and Dharma) across every Yuga and Manvantara, maintaining equilibrium between opposing forces of existence.',
                  cycleNote:
                    'Represents the enduring principle of cosmic sustenance; rests on Ananta Shesha symbolizing infinite continuity beyond finite clocks.',
                },
                {
                  id: 'shiva' as const,
                  role: 'Laya / Samhara · Dissolution & Renewal',
                  deity: 'Shiva',
                  accent: '#A78BFA',
                  summary:
                    'Absorbs worn-out structures into stillness so regeneration becomes possible—dissolution is viewed not as annihilation, but transformation.',
                  cycleNote:
                    'Symbolized by Nataraja’s cosmic dance, uniting rhythmic emergence (Damaru) and transformative dissolution (Agni).',
                },
              ].map((card) => {
                const isSelected = selectedCycleRole === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCycleRole(card.id)}
                    style={{
                      borderColor: isSelected ? card.accent : 'rgba(30, 41, 59, 0.9)',
                    }}
                    className={`flex flex-col items-start rounded-xl border p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isSelected ? 'bg-white/[0.06]' : 'bg-[#070B1E] hover:bg-white/[0.03]'
                    }`}
                  >
                    <span className="text-xs font-medium mb-1" style={{ color: card.accent }}>
                      {card.role}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      {card.deity}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-3">
                      {card.summary}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed mt-auto pt-3 border-t border-white/10">
                      {card.cycleNote}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Cyclic Philosophy + Explicit Epistemic Note */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-800 bg-[#070B1E] p-5 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
                  <Layers className="h-4 w-4" />
                  <span>Cyclic Existence &amp; Types of Dissolution (Pralaya)</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Rather than envisioning time as a one-way line from a single origin to a final end, Hindu cosmology models existence as rhythmic breathing: <strong className="text-white">Naimittika Pralaya</strong> occurs each evening of Brahma (every 4.32 billion human years), while <strong className="text-white">Prakritika Pralaya</strong> occurs at the end of Brahma’s 100-year lifespan, returning all elements into primordial stillness before a fresh cosmic dawn.
                </p>
              </div>

              <div className="rounded-xl border border-amber-300/25 bg-amber-400/[0.05] p-5 space-y-2">
                <div className="flex items-center gap-2 text-amber-200 text-sm font-semibold">
                  <Info className="h-4 w-4 shrink-0" />
                  <span>Important Scholarly Distinction</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Traditional Puranic and Siddhantic texts assign explicit numerical time scales to Yugas, Mahayugas, Kalpas, and Brahma’s lifespan. <strong className="text-white">No separate numerical clock units are invented or assigned for Vishnu or Shiva</strong>—their divine roles express cosmic principles of preservation and transformation transcending finite chronological counters.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
