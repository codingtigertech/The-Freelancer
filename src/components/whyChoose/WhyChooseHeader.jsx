export default function WhyChooseHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span
        data-choose="badge"
        className="inline-flex rounded-full border border-primary/15 bg-card/60 px-5 py-2 text-sm font-medium text-primary backdrop-blur-xl"
      >
        Delivered Professionally
      </span>

      <h2
        data-choose="heading"
        className="mt-6 text-4xl md:text-5xl font-bold tracking-tight text-white"
      >
        Trusted Workforce <br />
        Delivered Professionally
      </h2>

      <p
        data-choose="description"
        className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text"
      >
        We focus on reliability, professionalism and timely service so your work
        gets completed without hassle.
      </p>
    </div>
  );
}
