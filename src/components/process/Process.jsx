import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import ProcessHeader from "@/components/process/ProcessHeader";
import ProcessTimeline from "@/components/process/ProcessTimeline";
import { processEntrance } from "@/components/process/ProcessAnimations";

export default function Process() {
  const processRef = useRef(null);

  useGSAP(
    () => {
      return processEntrance(processRef.current);
    },
    {
      scope: processRef,
    },
  );

  return (
    <section ref={processRef} id="process" className="relative isolate overflow-hidden py:20 sm:py-32">
      <div
        className="absolute right-0 top-1/2 w-md h-112 -translate-y-1/2 rounded-full bg-primary/8 
        blur-[140px]"
      />

      <div className="relative z-10 mx-auto px-5 max-w-7xl">
        <ProcessHeader />
        <ProcessTimeline />
      </div>
    </section>
  );
}
