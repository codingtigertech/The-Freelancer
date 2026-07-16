export default function ServicesHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span
        data-services="badge"
        className="inline-flex items-center rounded-full border border-primary/15 bg-card/60 text-sm 
        font-medium px-5 py-2.5 text-primary backdrop-blur-xl"
      >
        Our Services
      </span>

      <h2
        data-services="heading"
        className="mt-6 text-4xl md:text-5xl font-bold leading-tight tracking-tight"
      >
        Professional Labour <br />
        Solutions For Every Industry
      </h2>

      <p
        data-services="description"
        className="mt-6 mx-auto max-w-2xl text-lg leading-8 text-text"
      >
        From exhibitions and housekeeping to warehouse operations and event
        staffing, we provide reliable manpower tailored to your business needs.
      </p>
    </div>
  );
}
