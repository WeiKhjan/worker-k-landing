import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { AgentsSection } from "@/components/landing/agents-section";
import { SkillsSection } from "@/components/landing/skills-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AgentsSection />
        <SkillsSection />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
