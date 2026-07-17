import { data } from "@/data";

export default function FAQHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span
        data-faq="badge"
        className="inline-flex rounded-full border border-primary/15 bg-card/60 px-5 py-2 text-sm font-medium text-primary backdrop-blur-xl"
      >
        {data.faq.badge}
      </span>

      <h2
        data-faq="heading"
        className="mt-6 text-4xl md:text-5xl font-bold tracking-tight"
      >
        {data.faq.heading}
      </h2>

      <p
        data-faq="description"
        className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text"
      >
        {data.faq.description}
      </p>
    </div>
  );
}
