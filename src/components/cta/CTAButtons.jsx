import { FaWhatsapp, FaArrowRight, FaInstagram } from "react-icons/fa";
import { data } from "@/data";

export default function CTAButtons() {
  return (
    <div
      data-cta="buttons"
      className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
    >
      <a
        href={data.cta.buttons.primary.href}
        className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-primary px-8 font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-[0_18px_45px_rgba(94,215,96,.35)] max-sm:w-full"
      >
        <FaWhatsapp className="text-lg" />
        {data.cta.buttons.primary.text}
        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>

      <a
        href={data.cta.buttons.secondary.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl border border-primary/15 bg-card/50 px-8 font-semibold text-white backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card 
        hover:shadow-[0_18px_40px_rgba(94,215,96,.12)] max-sm:w-full"
      >
        <FaInstagram className="text-primary text-lg transition-transform duration-300 group-hover:scale-110" />
        {data.cta.buttons.secondary.text}
      </a>
    </div>
  );
}
