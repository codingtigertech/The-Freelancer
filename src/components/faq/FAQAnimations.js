import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function faqEntrance(root) {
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
    .from(q('[data-faq="badge"]'), reveal)
    .from(
      q('[data-faq="heading"]'),
      {
        ...reveal,
        y: 40,
      },
      "-=0.4",
    )
    .from(q('[data-faq="description"]'), reveal, "-=0.4")
    .from(
      q("[data-faq-item]"),
      {
        opacity: 0,
        y: 40,
        stagger: 0.08,
        duration: 0.5,
        ease: "power3.out",
        clearProps: "opacity,transform",
      },
      "-=0.35",
    );
}
