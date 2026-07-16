const particles = [
  {
    position: "left-[12%] top-[18%]",
    size: "h-2 w-2",
    color: "bg-primary/70",
  },
  {
    position: "left-[22%] bottom-[24%]",
    size: "h-1.5 w-1.5",
    color: "bg-primary/60",
  },
  {
    position: "right-[14%] top-[22%]",
    size: "h-2 w-2",
    color: "bg-primary/70",
  },
  {
    position: "right-[8%] bottom-[28%]",
    size: "h-1.5 w-1.5",
    color: "bg-primary/60",
  },
  {
    position: "left-1/2 top-[8%] -translate-x-1/2",
    size: "h-2 w-2",
    color: "bg-primary/70",
  },
];

export default function HeroParticles() {
  return (
    <>
      {particles.map((particle, index) => (
        <span
          key={index}
          data-hero-particle
          className={`absolute rounded-full ${particle.position} ${particle.size} ${particle.color}`}
        />
      ))}
    </>
  );
}
