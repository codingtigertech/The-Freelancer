import { stats } from "@/data";

export default function HeroStats() {
  return (
    <div data-hero="stats" className="mt-14 flex items-center gap-8 flex-wrap">
      {stats.map((stat, index) => (
        <div key={stat.label} className="flex items-center">
          <div>
            <h3 className="text-3xl font-bold tracking-tight text-white">
              {stat.value}
            </h3>

            <p className="mt-1 text-muted text-sm">{stat.label}</p>
          </div>

          {index !== stats.length - 1 && (
            <div className="ml-8 h-12 w-px bg-primary/15" />
          )}
        </div>
      ))}
    </div>
  );
}
