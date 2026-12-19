import React from 'react';
import { TopicGuides } from '../src/components/EngineeringGuides';
import ServicePageShell from '../src/components/ServicePageShell';

export default function ResearchDevelopmentScreen() {
  return (
    <ServicePageShell
      seoTitle="Applied AI & Software R&D | On Time Technology"
      seoDescription="Explore applied AI, digital identity and cyber resilience research with On Time Technology. See how to test a prototype before investing in a full build."
      canonical="https://www.ott4future.com/research-development"
      eyebrow="RESEARCH & DEVELOPMENT"
      titleStart="Applied AI and"
      titleEnd="software R&D"
      titleColors={['#A855F7', '#EC4899']}
      subtitle="We help teams test software ideas with prototypes, from AI systems that verify content to digital identity services that limit the personal data they collect."
      features={[
        { icon: 'sparkles-outline', title: 'Applied AI', body: 'LLM agents, retrieval, evaluation pipelines and bespoke models trained on your domain.' },
        { icon: 'cube-outline', title: 'Web3 & Tokenisation', body: 'Smart contracts, on-chain identity, tokenised commodities and programmable settlement.' },
        { icon: 'shield-checkmark-outline', title: 'Cyber Security', body: 'Threat modelling, secure architectures and offensive research for next-gen attackers.' },
        { icon: 'eye-outline', title: 'Verifiable AI', body: 'Provenance, watermarking and cryptographic signatures for trustworthy content.' },
        { icon: 'planet-outline', title: 'Frontier Prototypes', body: 'Rapid build-measure-learn loops to de-risk strategic bets before investing at scale.' },
        { icon: 'school-outline', title: 'Capability Transfer', body: 'We embed our research into your team via workshops, documentation and joint projects.' },
      ]}
    >
      <TopicGuides topic="research-development" />
    </ServicePageShell>
  );
}

