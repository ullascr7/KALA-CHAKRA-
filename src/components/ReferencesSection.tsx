import { BookOpen, Compass, ShieldAlert } from 'lucide-react';
import { REFERENCE_SOURCES } from '../data/cosmologyData';

export function ReferencesSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="references" className="relative z-10 pt-20 pb-14 lg:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-300 mb-2">
            07. Indian Knowledge Systems &amp; Source Notes
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3" style={{ textWrap: 'balance' }}>
            Knowledge, Classical Texts &amp; Academic Context
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Every numerical ratio presented in this digital museum derives from canonical Sanskrit Puranic and Siddhantic treatises, contextualized alongside modern historical scholarship and contemporary astronomy.
          </p>
        </div>

        {/* Source Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {REFERENCE_SOURCES.map((src) => (
            <article
              key={src.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1026]/90 p-6 space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-amber-300 font-medium">{src.tradition}</span>
                  <span aria-hidden="true">·</span>
                  <span>{src.era}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {src.title}
                </h3>
                <p className="text-xs text-amber-200/80">{src.sanskritTitle}</p>
                <p className="text-sm font-medium text-slate-200">{src.focus}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{src.details}</p>
              </div>
              <div className="border-t border-slate-800 pt-3 flex items-center gap-2 text-xs font-mono-num text-slate-400">
                <BookOpen className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                <span>Citation: {src.keyCitation}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Comparative Epistemology Panel */}
        <div className="rounded-2xl border border-amber-300/25 bg-[#090E23] p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-300 mt-0.5 shrink-0" />
            <div className="space-y-1">
              <h3 className="font-display text-xl font-semibold text-white">
                Distinguishing Traditional Cosmology, History &amp; Modern Science
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Traditional Hindu cosmological durations (such as the 4.32 billion-year Kalpa and 311.04 trillion-year Para) are <strong className="text-white">philosophical, literary, and mathematical-calendrical frameworks</strong>—not empirical radiometric or astrophysical measurements of Earth’s or the universe’s physical age.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="rounded-xl border border-slate-800 bg-[#060918] p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Traditional Puranic Cosmology
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Uses symbolic 4:3:2:1 Yuga proportions, Kalpas, and Brahma’s 100-year Para to express metaphysical vastness, moral cycles (Dharma), and rhythmic creation/dissolution.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#060918] p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                Historical &amp; Siddhantic Astronomy
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Treatises like the Surya Siddhanta and Aryabhatiya utilized vast integer Kalpa/Mahayuga multiples (4,320,000 years) so planetary orbital periods could align at common epoch conjunctions.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#060918] p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                Modern Scientific Cosmology
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Determines planetary and cosmic ages through empirical observation (radiometric dating, CMB radiation, Hubble expansion): ~4.54 billion years for Earth and ~13.8 billion years for the observable universe.
              </p>
            </div>
          </div>
        </div>

        {/* Final Museum Tagline & Clean Footer */}
        <div className="border-t border-amber-200/15 pt-10 flex flex-col items-center text-center space-y-5">
          <p className="font-display text-base sm:text-xl font-semibold tracking-wider text-amber-200 max-w-4xl leading-relaxed">
            “FROM A HUMAN SECOND TO THE AGE OF THE COSMOS – EXPLORE TIME THROUGH THE WISDOM OF BHARAT.”
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span>Kala Chakra – The Cosmic Time Explorer</span>
            <span aria-hidden="true">·</span>
            <span>Indian Knowledge Systems Educational Exhibition</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Return to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
