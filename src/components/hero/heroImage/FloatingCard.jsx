import clsx from "clsx";

export default function FloatingCard({ position, icon: Icon, h3, p, index }) {
  return (
    <div
      data-hero-card={index}
      className={clsx(
        "absolute rounded-3xl border border-primary/15 bg-card/60 backdrop-blur-2xl px-3 sm:px-5 py-1.5 sm:py-4 shadow-[0_15px_40px_rgba(0,0,0,0.25)] transition-all duration-500 hover:border-primary/25 hover:bg-card/80 hover:shadow-[0_20px_45px_rgba(94,215,96,0.15)]",
        position,
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex justify-center items-center 
        w-7 h-7 sm:w-11 sm:h-11 rounded-2xl bg-primary/15"
        >
          <Icon className="text-primary" />
        </div>

        <div>
          <h3 className="sm:text-lg font-semibold">{h3}</h3>
          <p className="text-xs sm:text-sm text-muted">{p}</p>
        </div>
      </div>
    </div>
  );
}
