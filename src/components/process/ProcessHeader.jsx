import { data } from "@/data";

export default function ProcessHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span
        data-process="badge"
        className="inline-flex rounded-full border border-primary/15 bg-card/60 
        px-5 py-2.5 text-sm font-medium text-primary backdrop-blur-xl"
      >
        {data.process.badge}
      </span>

      <h2
        data-process="heading"
        className="mt-6 text-4xl md:text-5xl font-bold tracking-tight"
      >
        {data.process.heading}
      </h2>

      <p
        data-process="description"
        className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text"
      >
        {data.process.description}
      </p>
    </div>
  );
}
