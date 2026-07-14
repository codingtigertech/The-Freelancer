import { FaArrowRight } from "react-icons/fa";

const Left = () => {
  return (
    <div className="flex max-w-2xl flex-col">
      <span className="inline-flex w-fit rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
        Freelance Developer • Amravati
      </span>

      <h1 className="my-6 max-w-xl text-5xl lg:text-6xl font-bold tracking-tight">
        Building Premium Websites That Grow Your Business
      </h1>

      <p className="max-w-lg text-lg text-text">
        Modern websites, landing pages and web applications designed for speed,
        performance and conversion.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-background transition-colors duration-200 hover:bg-primary-hover"
        >
          Hire Me <FaArrowRight size={18} />
        </a>

        <a
          href="#services"
          className="rounded-full border border-card-elevated bg-card px-7 py-4 font-medium transition-colors duration-200 hover:border-primary"
        >
          View Services
        </a>
      </div>
    </div>
  );
};

export default Left;
