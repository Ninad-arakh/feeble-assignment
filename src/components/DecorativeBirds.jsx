import bgBird from "/birds/bgBird.svg";
import lowerBird1 from "/birds/Bird Group 3.svg";
import lowerBird2 from "/birds/Bird Group 7.svg";
import lowerBird3 from "/birds/Bird Group 11.svg";
import lowerBird4 from "/birds/Bird Group 6.svg";

const DecorativeBirds = () => {
  return (
    <>
      {/* Upper birds */}
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[27%] left-[15.5%] h-[14.96px] w-[42.36px]"
      />
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[30.7%] left-[25.8%] h-[13.96px] w-[42.36px]"
      />
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[28.3%] left-[73.3%] h-[13.96px] w-[42.36px]"
      />
      <img
        src={bgBird}
        alt=""
        aria-hidden="true"
        className="absolute top-[43.3%] left-[75.3%] h-[13.96px] w-[42.36px]"
      />

      {/* Lower birds */}
      <img
        src={lowerBird1}
        alt=""
        aria-hidden="true"
        className="absolute top-[86.2%] left-[18.2%] h-17.75 w-[9.46rem]"
      />
      <img
        src={lowerBird2}
        alt=""
        aria-hidden="true"
        className="absolute top-[80.2%] left-[34.5%] h-[56.99px] w-[5.49rem]"
      />
      <img
        src={lowerBird3}
        alt=""
        aria-hidden="true"
        className="absolute top-[89.4%] left-[65.8%] h-[54.38px] w-[8.014rem]"
      />
      <img
        src={lowerBird4}
        alt=""
        aria-hidden="true"
        className="absolute top-[81.4%] left-[81.8%] h-[101.99px] w-[8.014rem]"
      />
    </>
  );
};

export default DecorativeBirds;
