import Hero from "@/assets/images/hero.webp";
import FloatingCard from "@/components/hero/heroImage/FloatingCard";
import HeroParticles from "@/components/hero/heroImage/HeroParticles";
import { heroImageCards } from "@/data";

export default function HeroImage() {
  return (
    <div className="relative max-lg:my-24 flex justify-center items-center">
      <div
        data-hero="glow"
        className="absolute w-152 h-152 rounded-full bg-primary/12 blur-[120px]"
      />

      <div className="absolute w-136 h-136 rounded-full border border-primary/10" />

      <div className="absolute w-md h-112 rounded-full border border-white/5" />

      <div
        data-hero="image"
        className="relative flex justify-center items-end z-10"
      >
        <img
          src={Hero}
          alt="Educated Labour"
          className="w-full max-w-152 max-lg:scale-180 object-contain select-none drop-shadow-[0_40px_80px_rgba(0,0,0,0.45)] mask-[linear-gradient(to_bottom,black_70%,transparent_100%) [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
          draggable={false}
        />
      </div>

      <div className="absolute w-120 h-120 rounded-full bg-linear-to-b from-primary/15 via-primary/5 to-transparent blur-3xl" />

      <div className="absolute w-132 h-132 rounded-full border border-primary/10" />

      <div className="absolute w-116 h-116 rounded-full border border-white/5" />

      <div className="absolute bottom-4 w-80 h-14 rounded-full bg-black/40 blur-3xl" />

      {heroImageCards.map(({ key, position, icon, h3, p }, index) => (
        <FloatingCard
          key={key}
          position={position}
          icon={icon}
          h3={h3}
          p={p}
          index={index}
        />
      ))}

      <HeroParticles />
    </div>
  );
}
