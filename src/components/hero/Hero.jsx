import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import HeroBackground from "@/components/hero/HeroBackground";
import HeroContent from "@/components/hero/heroContent/HeroContent";
import HeroImage from "@/components/hero/heroImage/HeroImage";
import { heroEntrance } from "@/components/hero/HeroAnimations";
import { heroParallax } from "@/components/hero/HeroParallax";

export default function Hero() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      heroEntrance(heroRef.current);
      return heroParallax(heroRef.current);
    },
    {
      scope: heroRef,
    },
  );

  return (
    <section ref={heroRef} className="relative isolate overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-7rem)] max-w-7xl items-center px-5 py-10 sm:py-24">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          <HeroContent />
          <HeroImage />
        </div>
      </div>
    </section>
  );
}
