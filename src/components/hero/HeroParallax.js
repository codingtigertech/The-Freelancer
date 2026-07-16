import { gsap } from "gsap";

export function heroParallax(root) {
  const q = gsap.utils.selector(root);

  const image = q('[data-hero="image"]')[0];
  const cards = q("[data-hero-card]");
  const particles = q("[data-hero-particle]");
  const glow = q('[data-hero="glow"]')[0];

  const move = (x, y) => {
    if (image) {
      gsap.to(image, {
        x: x * 12,
        y: y * 12,
        duration: 0.8,
        ease: "power2.out",
      });
    }

    if (glow) {
      gsap.to(glow, {
        x: x * 28,
        y: y * 28,
        duration: 1.2,
        ease: "power2.out",
      });
    }

    gsap.to(cards, {
      x: x * 18,
      y: y * 18,
      duration: 1,
      stagger: 0.02,
      ease: "power2.out",
    });

    gsap.to(particles, {
      x: x * 36,
      y: y * 36,
      duration: 1.4,
      stagger: 0.01,
      ease: "power2.out",
    });
  };

  const handleMove = (e) => {
    const rect = root.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    move(x, y);
  };

  const reset = () => move(0, 0);

  root.addEventListener("mousemove", handleMove);
  root.addEventListener("mouseleave", reset);

  return () => {
    root.removeEventListener("mousemove", handleMove);
    root.removeEventListener("mouseleave", reset);
  };
}
