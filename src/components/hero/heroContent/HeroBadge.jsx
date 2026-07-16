import { HiBadgeCheck } from "react-icons/hi";

export default function HeroBadge() {
  return (
    <div
      data-hero="badge"
      className="inline-flex items-center gap-3 rounded-full border border-primary/15 bg-card/60 px-5 py-2.5 backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:bg-card/80 
      hover:shadow-[0_0_40px_rgba(94,215,96,0.12)]"
    >
      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
        </span>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15">
          <HiBadgeCheck className="text-lg text-primary" />
        </div>
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-sm font-semibold text-white">
          Trusted & Verified
        </span>

        <span className="mt-1 text-xs text-muted">Professional Workforce</span>
      </div>
    </div>
  );
}
