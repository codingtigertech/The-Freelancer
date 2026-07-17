import { data } from "@/data";

export default function WhyChooseHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span
        data-choose="badge"
        className="inline-flex rounded-full border border-primary/15 bg-card/60 px-5 py-2 text-sm font-medium text-primary backdrop-blur-xl"
      >
        {data.whyChoose.badge}
      </span>

      <h2
        data-choose="heading"
        className="mt-6 text-4xl md:text-5xl font-bold tracking-tight text-white"
      >
        {data.whyChoose.heading}
      </h2>

      <p
        data-choose="description"
        className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text"
      >
        {data.whyChoose.description}
      </p>
    </div>
  );
}
