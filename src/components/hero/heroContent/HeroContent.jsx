import HeroBadge from "@/components/hero/heroContent/HeroBadge";
import HeroButtons from "@/components/hero/heroContent/HeroButtons";
import HeroStats from "@/components/hero/heroContent/HeroStats";
import { data } from "@/data";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">
      <HeroBadge />

      <h1
        data-hero="heading"
        className="mt-7 text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white"
      >
        {data.hero.heading.first}
        <span className="text-primary">{data.hero.heading.firstGreen}</span>
        {data.hero.heading.second}
        <span className="text-primary">{data.hero.heading.secondGreen}</span>
      </h1>

      <p
        data-hero="description"
        className="mt-8 max-w-xl text-lg leading-8 text-text"
      >
        {data.hero.description}
      </p>

      <HeroButtons />
      <HeroStats />
    </div>
  );
}
