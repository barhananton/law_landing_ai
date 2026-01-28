import { Header } from "@/components/header";
import {
  Hero,
  TargetAudience,
  WhatIsAI,
  Program,
  Benefits,
  Pricing,
  Author,
  Testimonials,
  FAQ,
  WhyNow,
  CTA,
  Contact,
  Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TargetAudience />
        <WhatIsAI />
        <Program />
        <Benefits />
        <Pricing />
        <Author />
        <Testimonials />
        <WhyNow />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
