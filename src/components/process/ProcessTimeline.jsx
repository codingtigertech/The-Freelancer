import ProcessStep from "@/components/process/ProcessStep";
import { processSteps } from "@/data";

export default function ProcessTimeline() {
  return (
    <div className="relative mx-auto mt-24 max-w-6xl">
      <div
        data-process-line
        className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-primary/15"
      />

      <div className="space-y-6 lg:space-y-20">
        {processSteps.map(({ id, icon, title, description }, index) => (
          <ProcessStep
            key={id}
            icon={icon}
            title={title}
            description={description}
            index={index}
            id={id}
          />
        ))}
      </div>
    </div>
  );
}
