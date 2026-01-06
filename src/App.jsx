import React from "react";
import Navbar from "./components/Navbar";
import dots from "/dots.svg";

const App = () => {
  return (
    <div className="box-border w-full h-screen bg-[#007AFF]/10 relative font-[general-sans]">
      <Navbar />

      <div className=" pt-33 flex justify-center">
        <div className="inline-flex items-center gap-1.5 mx-auto bg-white px-1.5 py-0.5 rounded-full">
          <img src={dots} alt="dots" className="w-5.75" />
          <h6 className="text-xs -tracking-[0.4px] text-[#006fe8] font-medium">
            #1 iMessage Automation Tool
          </h6>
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
    </div>
  );
};

export default App;
