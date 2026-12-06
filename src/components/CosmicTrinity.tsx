import { useState } from 'react';
import { Sparkles, Shield, Flame } from 'lucide-react';

interface TrinityProfile {
  id: 'brahma' | 'vishnu' | 'shiva';
  name: string;
  epithet: string;
  sanskrit: string;
  principle: string;
  accentHex: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  leadSummary: string;
  panels: {
    id: string;
    label: string;
    heading: string;
    body: string;
    highlights: string[];
  }[];
}

const TRINITY_PROFILES: TrinityProfile[] = [
  {
    id: 'brahma',
    name: 'BRAHMA',
    epithet: 'THE CREATOR',
    sanskrit: 'सृष्टिकर्ता ब्रह्मा',
    principle: 'Srishti · Manifestation & Cosmic Architecture',
    accentHex: '#F5D061',
    imageSrc: '/src/assets/images/trinity_brahma_cosmos_1796576141727.jpg',
    imageAlt: 'Classical Indian artwork of four-faced Brahma seated on a golden cosmic lotus',
    caption: 'Fig. 1 — Brahma seated on the primordial cosmic lotus with sacred geometric mandalas.',
    leadSummary:
      'In Puranic cosmology, Brahma represents the creative impulse that brings structure, measure, and multiplicity out of unmanifest potentiality at the dawn of every Kalpa.',
    panels: [
      {
        id: 'role',
        label: 'Role in Creation',
        heading: 'Awakening the Manifest Cosmos',
        body: 'Emerging from the golden lotus at the dawn of each Kalpa, Brahma organizes the elements, planetary realms, and living beings. His four faces symbolize the four directions and the four Vedas—knowledge expressed across space and time.',
        highlights: [
          'Initiates cosmic differentiation (Srishti) at the start of every Kalpa day',
          'Symbolized holding the Vedas (knowledge) and Akshamala (cyclical beads of time)',
          'Operates within the finite macrocosmic boundary of 100 Brahma years',
        ],
      },
      {
        id: 'time',
        label: 'Cosmic Time Math',
        heading: "Brahma's Day, Night & 100-Year Lifespan",
        body: 'Unlike human calendars tuned to Earth’s orbit, Brahma’s temporal scale measures the lifespan of entire cosmic epochs. Every waking day of Brahma spans a thousand cycles of the four Yugas.',
        highlights: [
          '1 Day of Brahma (Kalpa) = 1,000 Mahayugas = 4,320,000,000 human years',
          '1 Full Day & Night = 2,000 Mahayugas = 8,640,000,000 human years',
          '1 Brahma Year = 360 full cycles = 3,110,400,000,000 human years',
          "Brahma's Lifespan (Para) = 100 Brahma years = 311,040,000,000,000 human years",
        ],
      },
    ],
  },
  {
    id: 'vishnu',
    name: 'VISHNU',
    epithet: 'THE PRESERVER',
    sanskrit: 'पालक श्री विष्णु',
    principle: 'Sthiti · Sustenance & Cosmic Equilibrium',
    accentHex: '#60A5FA',
    imageSrc: '/src/assets/images/trinity_vishnu_ananta_1796576141723.jpg',
    imageAlt: 'Classical Indian artwork of Vishnu resting on Ananta Shesha upon the cosmic ocean',
    caption: 'Fig. 2 — Vishnu reclining upon Ananta Shesha (Endless Remainder) on the Ocean of Milk.',
    leadSummary:
      'Vishnu embodies the sustaining intelligence (Sthiti) that preserves order, continuity, and ethical balance (Dharma) across every phase of cosmic manifestation and quiescence.',
    panels: [
      {
        id: 'ananta',
        label: 'Ananta Shesha',
        heading: 'Resting Upon Endless Continuity',
        body: 'Traditional iconography portrays Vishnu reclining peacefully upon the multi-hooded cosmic serpent Ananta Shesha—whose name literally means "the endless remainder." When a Kalpa dissolves into night, Shesha represents what endures between cosmic cycles.',
        highlights: [
          'Ananta ("infinite") + Shesha ("that which remains") signifies timeless continuity',
          'The Ocean of Milk (Kshira Sagara) symbolizes the calm primordial substratum of existence',
          'The lotus rising from Vishnu’s navel links preservation directly to Brahma’s creative emergence',
        ],
      },
      {
        id: 'cycles',
        label: 'Cosmic Cycles',
        heading: 'Balance Across Yugas Without Finite Clocks',
        body: 'Across shifting eras—from Satya to Kali Yuga—Vishnu represents the stabilizing force of cosmic law (Rta). Traditional texts describe Vishnu descending (Avatara) whenever equilibrium falters, guiding eras back toward renewal.',
        highlights: [
          'Preserves harmony across all 14 Manvantaras of a Kalpa',
          'Yoga Nidra symbolizes serene cosmic stillness between manifestation and dissolution',
          'Vishnu is a transcendent cosmic principle—no separate numerical clock unit is invented for Vishnu',
        ],
      },
    ],
  },
  {
    id: 'shiva',
    name: 'SHIVA',
    epithet: 'THE TRANSFORMER',
    sanskrit: 'संहारक एवं रूपांतरक शिव',
    principle: 'Laya / Samhara · Dissolution & Renewal',
    accentHex: '#A78BFA',
    imageSrc: '/src/assets/images/trinity_shiva_nataraja_1796576143238.jpg',
    imageAlt: 'Classical Chola-inspired artwork of Shiva Nataraja performing the cosmic dance within a ring of fire',
    caption: 'Fig. 3 — Shiva Nataraja performing the Ananda Tandava encircled by the Prabhamandala ring of fire.',
    leadSummary:
      'Shiva represents dissolution (Laya) and transformation—not mere destruction, but the vital turning point that clears exhausted forms so existence can renew.',
    panels: [
      {
        id: 'nataraja',
        label: 'Nataraja Symbolism',
        heading: 'The Cosmic Dance of Time & Motion',
        body: 'As Nataraja ("Lord of Dance"), Shiva dances within a blazing circle of fire (Prabhamandala) representing cyclical cosmic energy. Every gesture encodes the dynamic rhythm of the universe in motion.',
        highlights: [
          'Upper right hand holds the Damaru (hourglass drum): the rhythmic pulse of creation and sound',
          'Upper left hand holds Agni (flame): the transformative fire of dissolution',
          'Lower right hand offers Abhaya Mudra (fearlessness); raised foot signifies liberation beyond time',
        ],
      },
      {
        id: 'philosophy',
        label: 'Creation & Dissolution',
        heading: 'Two Halves of One Eternal Breath',
        body: 'In Shaiva and Puranic philosophy, creation and dissolution are inseparable partners, like inhaling and exhaling. Without transformation, cosmic structures would stagnate; through Laya, potential energy returns to pure stillness before the next dawn.',
        highlights: [
          'Transforms matter and form at the close of Kalpas (Pralaya) without annihilating underlying reality',
          'Earned the title Mahakala ("Great Time" or "Beyond Time") as the timeless witness of change',
          'Shiva expresses a cosmic principle of transformation rather than a numerical calendar measure',
        ],
      },
    ],
  },
];

export function CosmicTrinity() {
  const [activeId, setActiveId] = useState<'brahma' | 'vishnu' | 'shiva'>('brahma');
  const [activeSubTab, setActiveSubTab] = useState<number>(0);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const activeProfile =
    TRINITY_PROFILES.find((p) => p.id === activeId) ?? TRINITY_PROFILES[0];
  const currentPanel = activeProfile.panels[activeSubTab] ?? activeProfile.panels[0];

  const handleSelectDeity = (id: 'brahma' | 'vishnu' | 'shiva') => {
    setActiveId(id);
    setActiveSubTab(0);
  };

  return (
    <section id="trinity" className="relative z-10 py-20 lg:py-28 border-b border-amber-200/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-amber-300 mb-2">
            04. The Cosmic Trinity (Trimurti)
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3" style={{ textWrap: 'balance' }}>
            Brahma, Vishnu &amp; Shiva — Principles of Cosmic Time
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            In traditional Hindu thought, the endless turn of the Kala Chakra unfolds through three interdependent cosmic principles: manifestation, preservation, and transformative renewal.
          </p>
        </div>

        {/* Interactive Trinity Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {TRINITY_PROFILES.map((profile) => {
            const isSelected = profile.id === activeId;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => handleSelectDeity(profile.id)}
                style={{
                  borderColor: isSelected ? profile.accentHex : 'rgba(30, 41, 59, 0.9)',
                  backgroundColor: isSelected ? 'rgba(15, 22, 51, 0.95)' : '#090E23',
                }}
                className="flex flex-col items-start rounded-xl border p-5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="flex w-full items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: profile.accentHex }}>
                    {profile.epithet}
                  </span>
                  <span className="text-xs text-slate-400">{profile.sanskrit}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-1">
                  {profile.name}
                </h3>
                <p className="text-xs text-slate-300">{profile.principle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Museum Exhibition Showcase */}
        <div
          className="rounded-2xl border bg-[#0B1026]/95 p-6 sm:p-8"
          style={{ borderColor: `${activeProfile.accentHex}45` }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Framed Museum Artwork */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="overflow-hidden rounded-xl border border-amber-200/20 bg-[#060918]">
                {!imageErrors[activeProfile.id] ? (
                  <img
                    src={activeProfile.imageSrc}
                    alt={activeProfile.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageErrors((prev) => ({ ...prev, [activeProfile.id]: true }))
                    }
                    className="w-full aspect-[4/3] object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F1738] to-[#060918] p-6 text-center">
                    {activeProfile.id === 'brahma' && <Sparkles className="h-10 w-10 text-amber-300 mb-3" />}
                    {activeProfile.id === 'vishnu' && <Shield className="h-10 w-10 text-sky-300 mb-3" />}
                    {activeProfile.id === 'shiva' && <Flame className="h-10 w-10 text-violet-300 mb-3" />}
                    <span className="font-display text-xl font-bold text-white">
                      {activeProfile.name}
                    </span>
                    <span className="text-xs text-slate-400 mt-1">{activeProfile.epithet}</span>
                  </div>
                )}
              </div>
              <p className="mt-3 text-xs italic text-slate-400 leading-relaxed">
                {activeProfile.caption}
              </p>
            </div>

            {/* Right: Interactive Information Deck */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span style={{ color: activeProfile.accentHex }} className="font-semibold uppercase tracking-wider">
                    {activeProfile.name} – {activeProfile.epithet}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProfile.sanskrit}</span>
                </div>
                <p className="text-base text-slate-200 leading-relaxed">
                  {activeProfile.leadSummary}
                </p>
              </div>

              {/* Sub-panel Tabs */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
                  {activeProfile.panels.map((panel, idx) => {
                    const active = idx === activeSubTab;
                    return (
                      <button
                        key={panel.id}
                        type="button"
                        onClick={() => setActiveSubTab(idx)}
                        className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-[#070B1D] text-slate-300 border border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {panel.label}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#070B1D] p-5 space-y-3">
                  <h4 className="font-display text-xl font-semibold text-white">
                    {currentPanel.heading}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {currentPanel.body}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-slate-800/80">
                    {currentPanel.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: activeProfile.accentHex }}
                        />
                        <span className="font-mono-num sm:font-sans">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
