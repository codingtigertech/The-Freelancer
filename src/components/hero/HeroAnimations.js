import { gsap } from "gsap";

export function heroEntrance(root) {
  const q = gsap.utils.selector(root);

  const reveal = {
    opacity: 0,
    y: 24,
    duration: 0.7,
    ease: "power3.out",
    clearProps: "opacity,transform",
  };

  return gsap
    .timeline()

    .from(q('[data-hero="badge"]'), {
      ...reveal,
    })

    .from(
      q('[data-hero="heading"]'),
      {
        ...reveal,
        y: 36,
        duration: 0.8,
      },
      "-=0.35",
    )

    .from(
      q('[data-hero="description"]'),
      {
        ...reveal,
      },
      "-=0.45",
    )

    .from(
      q('[data-hero="buttons"]'),
      {
        ...reveal,
      },
      "-=0.45",
    )

    .from(
      q('[data-hero="stats"]'),
      {
        ...reveal,
        y: 20,
      },
      "-=0.45",
    )
    .from(
      q('[data-hero-particle]'),
      {
        ...reveal,
      },
      "-=0.45",
    )

    .from(
      q('[data-hero="image"]'),
      {
        x: 80,
        scale: 0.94,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        clearProps: "opacity,transform",
      },
      "-=0.8",
    )

    .from(
      q("[data-hero-card]"),
      {
        opacity: 0,
        y: 30,
        scale: 0.9,
        duration: 0.45,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "opacity,transform",
      },
      "-=0.55",
    );
}
