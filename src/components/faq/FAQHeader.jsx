export default function FAQHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span
        data-faq="badge"
        className="inline-flex rounded-full border border-primary/15 bg-card/60 px-5 py-2 text-sm font-medium text-primary backdrop-blur-xl"
      >
        Frequently Asked Questions
      </span>

      <h2
        data-faq="heading"
        className="mt-6 text-4xl md:text-5xl font-bold tracking-tight"
      >
        Got Questions?
        <br />
        We've Got Answers.
      </h2>

      <p
        data-faq="description"
        className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text"
      >
        Here are some of the most common questions people ask before hiring our
        workforce.
      </p>
    </div>
  );
}
