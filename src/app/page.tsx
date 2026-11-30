import { FooterContact } from "@/components/FooterContact";
import { HeroSection } from "@/components/HeroSection";
import { TeamDirectory } from "@/components/TeamDirectory";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#090d16] text-slate-100">
      <HeroSection />
      <TeamDirectory />
      <FooterContact />
    </main>
  );
}
