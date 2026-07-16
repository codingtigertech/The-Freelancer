import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import ServicesGrid from "@/components/services/ServicesGrid";
import ServicesHeader from "@/components/services/ServicesHeader";
import { servicesEntrance } from "@/components/services/ServicesAnimations";

export default function Services() {
  const servicesRef = useRef(null);

  useGSAP(
    () => {
      servicesEntrance(servicesRef.current);
    },
    { scope: servicesRef },
  );

  return (
    <section
      ref={servicesRef}
      id="services"
      className="relative isolate overflow-hidden py-32"
    >
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-lg h-128 rounded-full bg-primary/8 
        blur-[140px]"
      />

      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <ServicesHeader />
        <ServicesGrid />
      </div>
    </section>
  );
}
