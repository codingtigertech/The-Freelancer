import { FaArrowRight } from "react-icons/fa";

export default function ServiceCard({ title, description, icon: Icon }) {
  return (
    <article
      data-service-card
      className={
        "group relative overflow-hidden rounded-3xl border border-primary/10 bg-card/60 p-7 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/25 hover:bg-card/80   hover:shadow-[0_20px_60px_rgba(94,215,96,0.12)]"
      }
    >
      <div className="absolute -right-1/2 -top-12 w-32 h-32 rounded-full bg-primary/8 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex justify-center items-center w-16 h-16 rounded-2xl border border-primary/10 bg-primary/10">
        <Icon className="text-2xl text-primary" />
      </div>

      <h3 className="mt-8 text-2xl font-semibold tracking-tight">{title}</h3>

      <p className="mt-4 leading-7 text-text">{description}</p>

      <div className="mt-8 flex items-center justify-between">
        <span className="text-sm font-medium text-primary">Learn More</span>

        <div
          className="flex justify-center items-center w-10 h-10 rounded-full border border-primary/10 bg-background transition-all duration-300 group-hover:border-primary/30 
          group-hover:bg-primary 
          group-hover:text-background"
        >
          <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </article>
  );
}
