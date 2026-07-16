import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ctaEntrance(root) {
  const q = gsap.utils.selector(root);

  const reveal = {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: "power3.out",
    clearProps: "opacity,transform",
  };

  return gsap
    .timeline({
      scrollTrigger: {
        trigger: root,
        start: "top 75%",
        once: true,
      },
    })
    .from(q('[data-cta="badge"]'), reveal)
    .from(
      q('[data-cta="heading"]'),
      {
        ...reveal,
        y: 40,
        duration: 0.8,
      },
      "-=0.4",
    )
    .from(q('[data-cta="description"]'), reveal, "-=0.45")
    .from(
      q('[data-cta="buttons"]'),
      {
        ...reveal,
        y: 20,
      },
      "-=0.4",
    );
}
