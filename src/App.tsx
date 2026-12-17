/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DiscoveryQuestionsSection } from './components/DiscoveryQuestionsSection';
import { Footer } from './components/Footer';
import { FounderProfileSection } from './components/FounderProfileSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InnovationTabsSection } from './components/InnovationTabsSection';
import { RadiusFillSimulator } from './components/RadiusFillSimulator';
import { RevenueModelSection } from './components/RevenueModelSection';
import { ThreeIModelSection } from './components/ThreeIModelSection';
import { WaitlistSection } from './components/WaitlistSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFBFA] text-[#111815]">
      <Header />
      <main>
        <HeroSection />
        <RadiusFillSimulator />
        <DiscoveryQuestionsSection />
        <ThreeIModelSection />
        <InnovationTabsSection />
        <RevenueModelSection />
        <FounderProfileSection />
        <WaitlistSection />
      </main>
      <Footer />
    </div>
  );
}
