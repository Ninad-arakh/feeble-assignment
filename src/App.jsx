import React from "react";
import Navbar from "./components/Navbar";
import dots from "/dots.svg";
import mac from "/mac.svg";

const App = () => {

  return (
    <div className=" pt-10 bg-[#007AFF]/10 relative font-[general-sans]">
      <Navbar />

      <div className=" mx-30">
        <div className="pt-36.25">
          <div className="border w-184 mx-auto flex flex-col"></div>
        </div>
      </div>

      <div className=" pt-31 flex justify-center">
        <div className="inline-flex items-center gap-1.5 mx-auto bg-white px-1.5 py-0.5 rounded-full">
          <img src={dots} alt="dots" className="w-5.75" />
          <span className="text-xs -tracking-[0.4px] text-[#006fe8] font-medium">
            #1 iMessage Automation Tool
          </span>
        </div>
      </div>

      <div className="w-full flex justify-center mt-4.25 cursor-default">
        <div className="w-[38.66%] text-center flex justify-center items-center">
          <h1 className="text-[46px] -tracking-[1px] font-[general-bold]  leading-13.75">
            {" "}
            <span className="text-[#007aff]"> iMessage </span> Automation for
            Teams and AI Workflows.
          </h1>
        </div>
      </div>

      <div className="mt-4.25 w-[29%] max-w-130 mx-auto">
        <p className="text-[12.5px] -tracking-[0.1px] leading-4 text-center">
          Coup lets you, your team, or AI workflows send iMessages directly from
          your phone number, running securely on your Mac or Mac Mini.
        </p>

        <div className="mt-4.25 flex justify-center border">
          <button className="flex items-center bg-[#007AFF] text-white py-3 px-5">Get Started</button>
          <button className="flex items-center">
              <img src={mac} alt="mac icon" className="h-4" />
            <span> | </span>
             Download the Mac app
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
