import dots from "/dots.svg";
import mac from "/mac.svg";
import clouds from "/clouds.svg";
import DecorativeBirds from "./DecorativeBirds";
import downArrow from "/arrow-down-04.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import EllipseGlow from "./Ellipse";
import { arrowAnimation, cloudsAnimation, glowAnimation, heroContentAnimation } from "../animations/hero,animation";

const HeroSection = () => {
  const heroContentRef = useRef(null);
  const arrowRef = useRef(null)
  const cloudsRef = useRef(null)
  const ellipseRef =  useRef(null)

  useGSAP(() => {
    heroContentAnimation(heroContentRef);
    arrowAnimation(arrowRef)
    cloudsAnimation(cloudsRef)
    glowAnimation(ellipseRef)
  }, []);

  return (
    <section className="relative h-screen bg-[#007AFF]/10 pt-10 overflow-hidden">
      {/* HERO CONTENT */}
      <div ref={heroContentRef} className="relative z-10 mx-30 pt-36.25">
        <div className="mx-auto w-184">
          {/* Badge */}
          <div className="flex justify-center">
            <div className="flex items-center gap-2 rounded-full bg-white px-2 py-0.5">
              <img
                src={dots}
                alt=""
                aria-hidden="true"
                className="h-4.25 -mt-0.5"
              />
              <span className="text-[16px] text-[#006fe8] -tracking-[0.1px]">
                #1 iMessage Automation Tool
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="mt-6 text-center text-[64px] font-bold leading-19.25 -tracking-[1.25px]">
            <span className="text-[#007AFF]">iMessage</span> Automation for
            Teams and AI Workflows.
          </h1>

          {/* Description */}
          <p className="mx-18.75 mt-6 text-center text-[18px] font-light leading-5.75 -tracking-[0.3px]">
            Coup lets you, your team, or AI workflows send iMessages directly
            from your phone number, running securely on your Mac or Mac Mini.
          </p>

          {/* CTA */}
          <div className="mx-40.25 mt-12 flex justify-center gap-3">
            <button className="rounded-full bg-[#007AFF] px-5 py-2.25 text-[18px] text-white -tracking-[0.2px]">
              Get Started
            </button>

            <button className="flex items-center gap-0.75 rounded-full border-[0.7px] border-[#6C788F] px-5 py-2.25 text-[18px] -tracking-[0.2px]">
              <img
                src={mac}
                alt=""
                aria-hidden="true"
                className="h-5.5 -mt-1.5"
              />
              <span className="h-[0.1px] w-4.5 rotate-90 bg-[#6C788F]" />
              Download the Mac app
            </button>
          </div>
        </div>
      </div>

      <div ref={arrowRef} className="mx-auto w-161.25 bottom-15 flex justify-center flex-col items-center absolute left-1/2 -translate-x-1/2">
        <h6 className="font-medium -tracking-[0.2px] text-[18px] text-[#1D2026]">
          Scroll to learn more
        </h6>
        <img src={downArrow} alt="" className="h-8 w-8 mt-1.75" />
      </div>

      {/* Clouds */}
      <img
        src={clouds}
        ref={cloudsRef}
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full"
      />

      {/* white glow  */}
      <EllipseGlow ellipseRef={ellipseRef}/>

      {/* Birds */}
      <DecorativeBirds />
    </section>
  );
};

export default HeroSection;
