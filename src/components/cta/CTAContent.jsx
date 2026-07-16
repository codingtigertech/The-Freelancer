import CTAButtons from "@/components/cta/CTAButtons";

export default function CTAContent() {
  return (
    <div className="relative overflow-hidden rounded-4xl border border-primary/15 bg-card/70 px-8 py-16 backdrop-blur-3xl md:px-16">
      <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-primary/10 blur-[120px]" />

      <div className="absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-primary/10 blur-[120px]" />

      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="relative z-10 text-center">
        <span
          data-cta="badge"
          className="inline-flex rounded-full border border-primary/15 bg-background/40 px-5 py-2.5 text-sm font-medium text-primary"
        >
          Ready To Hire?
        </span>

        <h2
          data-cta="heading"
          className="mx-auto mt-6 max-w-4xl md:text-6xl text-4xl font-bold leading-tight tracking-tight"
        >
          Need Reliable Labour
          <br />
          For Your Next Project?
        </h2>

        <p
          data-cta="description"
          className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text"
        >
          Get verified manpower quickly for exhibitions, cleaning, warehouse
          work, events and much more.
        </p>

        <CTAButtons />
      </div>
    </div>
  );
}
