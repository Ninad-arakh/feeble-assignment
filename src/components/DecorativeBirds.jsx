import bgBird from "/birds/bgBird.svg";
import dots from "/dots.svg"
import lowerBird1 from "/birds/Bird Group 3.svg";
import lowerBird2 from "/birds/Bird Group 7.svg";
import lowerBird3 from "/birds/Bird Group 11.svg";
import lowerBird4 from "/birds/Bird Group 6.svg";
import leftBird from "/flyingBirds/left.svg"
import rightBird from "/flyingBirds/right.svg"
import { useGSAP } from "@gsap/react";
import { birdsAnimation, BirdsFade, flyingBirds, opacityBirds } from "../animations/birds.animation";
import { useRef } from "react";
import gsap from "gsap";


const DecorativeBirds = () => {

  const leftBirdRef = useRef(null)
  const rightBirdRef = useRef(null)



  useGSAP(() => {
    birdsAnimation(".birds")
    opacityBirds(".birdsO")
    BirdsFade(".birdsFade")
    flyingBirds(leftBirdRef, rightBirdRef)
  }, [])

  return (
    <>
      {/* Upper birds */}
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[27%] left-[15.5%] h-[14.96px] w-[42.36px] birds"
      />
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[30.7%] left-[25.8%] h-[13.96px] w-[42.36px] birdsO"
      />

      {/* opacity */}
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[30.7%] left-[25.8%] h-[13.96px] w-[42.36px] birdsFade opacity-0"
      />


      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[28.3%] left-[73.3%] h-[13.96px] w-[42.36px] birds"
      />
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[43.3%] left-[75.3%] h-[13.96px] w-[42.36px] birdsO"
      />

      {/* opacity  */}
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[43.3%] left-[75.3%] h-[13.96px] w-[42.36px] birdsFade opacity-0"
      />

      {/* Lower birds */}
      <img
        src={lowerBird1}
        alt=""
        aria-hidden="true"
        className="absolute top-[86.2%] left-[18.2%] h-17.75 w-[9.46rem] birds"
      />
      <img
        src={lowerBird2}
        alt=""
        aria-hidden="true"
        className="absolute top-[82.1%] left-[34.65%] h-[56.99px] w-[5.49rem] birds"
      />
      <img
        src={lowerBird3}
        alt=""
        aria-hidden="true"
        className="absolute top-[89%] left-[65.8%] h-[54.38px] w-[8.014rem] birds"
      />
      <img
        src={lowerBird4}
        alt=""
        aria-hidden="true"
        className="absolute top-[82%] left-[82.2%] h-[101.99px] w-[8.014rem] birds"
      />

      {/* left flying bird  */}
      <div ref={leftBirdRef} className="absolute -ml-[8vw] z-10">
        <img src={leftBird} alt="" aria-hidden="true"
          className=" w-[133.07px] h-[73.71px]" />
        <img src={dots} alt="" className=" absolute left-20 top-10 -rotate-[21.24deg] w-[34.43px] h-[19.91px]" />
      </div>

      {/* right flying bird  */}
      <div ref={rightBirdRef} className="absolute top-[70vh] -right-37.5 z-10">
        <img src={rightBird} alt="" aria-hidden="true"
          className=" w-[133.07px] h-[73.71px] " />
        <img src={dots} alt="" className=" left-5 absolute top-10 rotate-[21.24deg] w-[34.43px] h-[19.91px]" />
      </div>
    </>
  );
};

export default DecorativeBirds;
