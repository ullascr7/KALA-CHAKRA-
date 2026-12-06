/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CosmicCanvas } from './components/CosmicCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CosmicExplorer } from './components/CosmicExplorer';
import { InteractiveTimeline } from './components/InteractiveTimeline';
import { TimeConverter } from './components/TimeConverter';
import { CosmicTrinity } from './components/CosmicTrinity';
import { CosmicScaleComparison } from './components/CosmicScaleComparison';
import { KnowledgeQuiz } from './components/KnowledgeQuiz';
import { ReferencesSection } from './components/ReferencesSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#060918] text-slate-100 overflow-x-clip">
      <CosmicCanvas />
      <Navbar />
      <main>
        <HeroSection />
        <CosmicExplorer />
        <InteractiveTimeline />
        <TimeConverter />
        <CosmicTrinity />
        <CosmicScaleComparison />
        <KnowledgeQuiz />
      </main>
      <ReferencesSection />
    </div>
  );
}
