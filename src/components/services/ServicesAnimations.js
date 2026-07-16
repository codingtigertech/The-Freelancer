import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function servicesEntrance(root) {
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
    .from(q('[data-services="badge"]'), {
      ...reveal,
    })
    .from(
      q('[data-services="heading"]'),
      {
        ...reveal,
        y: 40,
        duration: 0.8,
      },
      "-=0.45",
    )

    .from(q('[data-services="description"]'), reveal, "-=0.45")

    .from(q("[data-service-card]"), {
      opacity: 0,
      y: 40,
      x: (index) => (index % 2 === 0 ? -20 : 20),
      duration: 0.6,
      stagger: 0.3,
      ease: "power3.out",
      clearProps: "opacity,transform",
    });
}
