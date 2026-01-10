import gsap from "gsap";

export const navbarAnimation = (Ref) => {
  gsap.from(Ref.current, {
    opacity: 0,
    delay:0.8,
    duration: 1,
    // ease: "power2.out",
  });
}