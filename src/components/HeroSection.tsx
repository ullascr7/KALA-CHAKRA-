import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { KalaChakraMandala } from './KalaChakraMandala';
import { YUGAS, YugaInfo } from '../data/cosmologyData';

const HERO_TIMELINE_NODES = [
  { label: '1 Second', value: 'Human Pulse', target: 'explorer' },
  { label: '1 Year', value: '365.25 Days', target: 'explorer' },
  { label: 'Kali Yuga', value: '432,000 yrs', target: 'timeline' },
  { label: 'Mahayuga', value: '4.32M yrs', target: 'timeline' },
  { label: '1 Kalpa', value: '4.32B yrs', target: 'explorer' },
  { label: "Brahma's Para", value: '311.04T yrs', target: 'comparison' },
];

export function HeroSection() {
  const [selectedYugaId, setSelectedYugaId] = useState<YugaInfo['id']>('satya');
  const [imgError, setImgError] = useState(false);

  const selectedYuga = YUGAS.find((y) => y.id === selectedYugaId) ?? YUGAS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-20 pb-10 border-b border-amber-200/10"
    >
      {/* Atmospheric Astronomical Observatory Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_cosmic_observatory_1796576140578.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-30"
          />
        ) : (
          <div className="h-full w-full bg-radial from-indigo-950/60 via-[#060918] to-[#060918]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060918]/85 via-[#060918]/78 to-[#060918]" />
      </div>

      {/* Main Two-Column Cosmic Planetarium Stage */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Monumental Typography & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs tracking-widest uppercase text-amber-300/90 font-medium">
              <span>Indian Knowledge Systems</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Digital Planetarium</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Puranic &amp; Siddhantic Cosmology</span>
            </div>

            <div className="space-y-4">
              <h1
                className="font-display font-bold tracking-wider text-white"
                style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.75rem)', lineHeight: 1.06, textWrap: 'balance' }}
              >
                KALA CHAKRA
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-amber-200/95 leading-snug max-w-2xl" style={{ textWrap: 'balance' }}>
                Explore the Universe Through the Concept of Time in Ancient Indian Cosmology.
              </p>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                From a single human second to the vast cycles of cosmic existence, discover how ancient Indian traditions described time.
              </p>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('explorer')}
                className="inline-flex items-center gap-2.5 rounded-md bg-amber-400 px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-950 transition-all duration-200 hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>START EXPLORING</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('timeline')}
                className="inline-flex items-center gap-2.5 rounded-md border border-amber-300/40 bg-[#0B112B]/80 px-6 py-3.5 text-sm font-semibold tracking-wide text-amber-200 transition-colors duration-200 hover:border-amber-300 hover:bg-amber-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="h-4 w-4 text-amber-300" />
                <span>EXPLORE COSMIC TIME</span>
              </button>
            </div>

            {/* Interactive Mandala Focal Readout */}
            <div className="mt-6 border-t border-amber-200/15 pt-5 max-w-xl">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-400 mb-1.5">
                <span>Selected Chakra Segment (Click wheel to inspect)</span>
                <span className="font-mono-num text-amber-300">{selectedYuga.percentageOfMahayuga}% of Mahayuga</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-lg font-semibold text-white">{selectedYuga.name}</span>
                <span className="text-sm text-amber-300/85">{selectedYuga.devanagari}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="font-mono-num text-sm text-slate-200">
                  {selectedYuga.humanYears.toLocaleString()} human years
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Rotating Kala Chakra Mandala */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <KalaChakraMandala
              activeYugaId={selectedYugaId}
              onSelectYuga={(id) => setSelectedYugaId(id)}
              size="hero"
            />
          </div>
        </div>
      </div>

      {/* Bottom Animated Cosmic Timeline Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="rounded-xl border border-amber-200/15 bg-[#0A0F27]/85 backdrop-blur-sm p-4 sm:p-5">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="text-xs font-medium tracking-wider uppercase text-amber-300/90">
              Cosmic Time Spectrum
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Select any milestone to navigate
            </span>
          </div>
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-4 left-6 right-6 h-px bg-gradient-to-r from-slate-600 via-amber-400/60 to-violet-400/60"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {HERO_TIMELINE_NODES.map((node, index) => (
                <button
                  key={node.label}
                  type="button"
                  onClick={() => scrollToSection(node.target)}
                  className="group relative flex flex-col items-start md:items-center text-left md:text-center rounded-lg p-2.5 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="hidden md:flex mb-2 h-2.5 w-2.5 rounded-full border border-amber-300 bg-[#060918] group-hover:bg-amber-300 transition-colors"
                  />
                  <span className="text-[11px] font-mono-num text-amber-300/80">
                    0{index + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-amber-200 transition-colors">
                    {node.label}
                  </span>
                  <span className="text-xs font-mono-num text-slate-400">
                    {node.value}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
