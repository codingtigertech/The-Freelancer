import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import CTAContent from "@/components/cta/CTAContent";
import { ctaEntrance } from "@/components/cta/CTAAnimations";

export default function CTA() {
  const ctaRef = useRef(null);

  useGSAP(
    () => {
      ctaEntrance(ctaRef.current);
    },
    { scope: ctaRef },
  );

  return (
    <section id="contact" ref={ctaRef} className="relative isolate overflow-hidden py-32">
      <div className="absolute left-1/2 top-1/2 w-152 h-152 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <CTAContent />
      </div>
    </section>
  );
}
