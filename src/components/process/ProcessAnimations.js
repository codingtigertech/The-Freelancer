import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function processEntrance(root) {
  const q = gsap.utils.selector(root);

  const reveal = {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: "power3.out",
    clearProps: "opacity,transform",
  };

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top 75%",
      once: true,
    },
  });

  tl.from(q('[data-process="badge"]'), {
    ...reveal,
  })

    .from(
      q('[data-process="heading"]'),
      {
        ...reveal,
        y: 40,
        duration: 0.8,
      },
      "-=0.45",
    )

    .from(q('[data-process="description"]'), reveal, "-=0.45")

    .from(
      q("[data-process-line]"),
      {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1,
        ease: "power2.out",
        clearProps: "transform",
      },
      "-=0.2",
    )

    .from(
      q("[data-process-step]"),
      {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "opacity,transform",
      },
      "-=0.6",
    )

    .from(
      q("[data-process-node]"),
      {
        scale: 0,
        stagger: 0.15,
        duration: 0.4,
        ease: "back.out(1.8)",
        clearProps: "transform",
      },
      "<",
    );

  return tl;
}
