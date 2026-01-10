import gsap from "gsap";

export const heroContentAnimation = (heroRef) => {
  gsap.from(heroRef.current, {
    opacity: 0,
    delay:0.7,
    duration: 1,
    // ease: "power2.out",
  });
};
