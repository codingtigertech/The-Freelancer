export default function ProcessStep({
  id,
  icon: Icon,
  title,
  description,
  index,
}) {
  const isEven = index % 2 === 0;

  const Card = (
    <article
      className="group relative w-full max-w-md rounded-3xl border border-primary/10 bg-card/60 p-5 lg:p-7 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/25 
      hover:shadow-[0_20px_60px_rgba(94,215,96,.12)]"
    >
      <div
        className="flex w-10 h-10 lg:h-16 lg:w-16 items-center justify-center rounded-2xl 
      bg-primary/10"
      >
        <Icon className="lg:text-2xl text-primary" />
      </div>

      <h3 className="mt-3 lg:mt-7 text-lg lg:text-2xl font-semibold">
        {title}
      </h3>

      <p className="mt-2 lg:mt-4 max-lg:text-sm leading-7 text-text">
        {description}
      </p>
    </article>
  );

  return (
    <div
      data-process-step
      className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_auto_1fr]"
    >
      {isEven ? (
        <div className="flex justify-end">
          <div className="relative lg:pr-20">
            {Card}
            <div
              className="max-lg:hidden absolute right-0 top-1/2 h-px w-20 -translate-y-1/2 bg-linear-to-r 
            from-primary/50 to-primary/10"
            />
          </div>
        </div>
      ) : (
        <div />
      )}

      <div className="max-lg:hidden relative flex justify-center">
        <div
          data-process-node
          className="relative z-20 flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-background"
        >
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl" />

          <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-card">
            <span className="font-bold text-primary">{id}</span>
          </div>
        </div>
      </div>

      {!isEven ? (
        <div className="flex justify-start max-lg:mb-20">
          <iv className="relative lg:pl-20">
            <div className="absolute left-0 top-1/2 h-px w-20 -translate-y-1/2 bg-linear-to-l from-primary/50 to-primary/10" />
            {Card}
          </iv> 
        </div>
      ) : (
        <div />
      )}
    </div>
  );
}
