import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import FAQHeader from "@/components/faq/FAQHeader";
import FAQAccordion from "@/components/faq/FAQAccordian";
import { faqEntrance } from "@/components/faq/FAQAnimations";

export default function FAQ() {
  const faqRef = useRef(null);

  useGSAP(
    () => {
        return faqEntrance(faqRef.current);
    },
    {
      scope: faqRef,
    },
  );

  return (
    <section ref={faqRef} id="faq" className="relative isolate py-32">
      <div
        className="absolute right-0 top-1/2 h-112 w-md -translate-y-1/2 rounded-full bg-primary/8 
        blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5">
        <FAQHeader />
        <FAQAccordion />
      </div>
    </section>
  );
}
