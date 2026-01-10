import gsap from "gsap";

const animation = (target) => {
  gsap.from(target.current, {
    opacity: 0,
    delay:0.8,
    duration: 1,
    ease: "power1.out",
  });
}

export const heroContentAnimation = (target) => {
  animation(target);
};

export const arrowAnimation = (target) => {
  animation(target);
};
export const cloudsAnimation = (target) => {
  gsap.from(target.current,{
    y: "100vh",
    delay: 0.8, 
    duration: 1,
    ease: "power1.out",
  })
};

export const glowAnimation = (target) => {
  gsap.from(target.current,{
    y: "-100vh",
    delay: 0.8, 
    duration: 1,
    ease: "power1.out",
  })
};

