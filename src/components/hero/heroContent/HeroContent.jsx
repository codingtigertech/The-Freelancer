import HeroBadge from "@/components/hero/heroContent/HeroBadge";
import HeroButtons from "@/components/hero/heroContent/HeroButtons";
import HeroStats from "@/components/hero/heroContent/HeroStats";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">
      <HeroBadge />

      <h1
        data-hero="heading"
        className="mt-7 text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white"
      >
        Premium Labour
        <span className="text-primary"> Services</span>
        <br />
        For Every Need
      </h1>

      <p
        data-hero="description"
        className="mt-8 max-w-xl text-lg leading-8 text-text"
      >
        Reliable, educated and verified labour services in Amravati for
        cleaning, exhibitions, warehouse work, shifting, event management,
        marketing and much more.
      </p>

      <HeroButtons />
      <HeroStats />
    </div>
  );
}
