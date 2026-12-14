import { AboutSection } from "../components/home/AboutSection";
import { HeroSection } from "../components/home/HeroSection";
import { NewsSection } from "../components/home/NewsSection";

export function HomePage() {
  return (
    <div className="relative overflow-x-clip px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-10 lg:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-[640px] w-[1100px] max-w-full -translate-x-1/2 rounded-full bg-[#5F93CC]/10 blur-[90px]"
      />

      <div className="relative z-10 mx-auto flex max-w-[1140px] flex-col gap-11">
        <HeroSection />
        <AboutSection />
        <NewsSection />
      </div>
    </div>
  );
}
