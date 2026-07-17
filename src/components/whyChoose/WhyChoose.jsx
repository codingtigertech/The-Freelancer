import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import WhyChooseHeader from "@/components/whyChoose/WhyChooseHeader";
import WhyChooseGrid from "@/components/whyChoose/WhyChooseGrid";

export default function WhyChoose() {
  const sectionRef = useRef(null);

  useGSAP(() => {}, { scope: sectionRef });
  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative isolate overflow-hidden py-32"
    >
      <div className="absolute left-1/2 top-1/2 w-136 h-136 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <WhyChooseHeader />
        <WhyChooseGrid />
      </div>
    </section>
  );
}
