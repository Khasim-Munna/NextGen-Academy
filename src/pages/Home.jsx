import React from 'react';
import { HeroSection, StatsSection } from '../sections/HeroAndStatsSection';
import { PlatformSection, LearningFlowSection } from '../sections/PlatformAndFlowSection';
import { WhyNextGenSection, LearningDomainsSection } from '../sections/WhyNextGenAndDomainsSection';
import { CommunitySection, FinalCTASection } from '../sections/CommunityAndCTASection';

export function Home() {
  return (
    <>
      {/* 1. Hero Section (Dark) */}
      <HeroSection />

      {/* 2. Statistics Section (Dark Elevated) */}
      <StatsSection />

      {/* 3. Platform Overview Section (Pure White) */}
      <PlatformSection />

      {/* 4. Learning Flow Section (Dark Navy) */}
      <LearningFlowSection />

      {/* 5. Why NextGen Section (Pure White) */}
      <WhyNextGenSection />

      {/* 6. Learning Domains Section (Dark Navy) */}
      <LearningDomainsSection />

      {/* 7. Community Section (Pure White) */}
      <CommunitySection />

      {/* 8. Final CTA Section (Dark Navy with Cyan Accent) */}
      <FinalCTASection />
    </>
  );
}
