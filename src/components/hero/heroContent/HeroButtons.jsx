import { FaArrowRight } from "react-icons/fa";
import { FiPlayCircle } from "react-icons/fi";

export default function HeroButtons() {
  return (
    <div
      data-hero="buttons"
      className="mt-10 flex items-center flex-wrap gap-4"
    >
      <a
        href="#contact"
        className="group inline-flex items-center h-14 gap-3 rounded-2xl bg-primary px-7 font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-[0_15px_40px_rgba(94,215,96,0.35)]"
      >
        Hire Me
        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>

      <a
        href="#services"
        className="group inline-flex items-center gap-3 h-14 rounded-2xl border border-primary/15 bg-card/60 
        px-7 font-medium text-white backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-[0_10px_30px_rgba(94,215,96,0.12)]"
      >
        <FiPlayCircle
          size={20}
          className="text-primary transition-transform duration-300 group-hover:scale-110"
        />
        Explore Services
      </a>
    </div>
  );
}
