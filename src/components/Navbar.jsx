import React from "react";
import logo from "/logo.svg";

const Navbar = () => {
  return (
    <div className="w-300 rounded-full flex justify-between items-center bg-[#ffffff] absolute top-10 left-1/2 -translate-x-1/2 px-5 pl-6 py-5 shadow-2xs">
      <img src={logo} alt=" navbarLogo" className="h-8.5 w-[106.94px]" />

      <div className="flex gap-4.5 text-[16px]  text-[#8C97A8]">
        <h4 className="hover:text-[#000000] px-3 py-2 tracking-[0.1px] cursor-default">How it Works</h4>
        <h4 className="hover:text-[#000000] px-3 py-2 tracking-[0.1px] cursor-default">Pricing</h4>
        <h4 className="hover:text-[#000000] px-3 py-2 tracking-[0.1px] cursor-default">Use Case</h4>
        <h4 className="hover:text-[#000000] px-3 py-2 tracking-[0.1px] cursor-default">FAQ</h4>
      </div>
      
        <button className="relative px-4.5 py-2 flex items-center  rounded-full bg-[#007AFF] -tracking-[2%] text-[#ffffff] overflow-hidden group hover:shadow-[0_0_10px_rgba(0,0,0,0.15)] focus:outline-none ">
            <span className="absolute inset-0 bg-[#ffffff] rounded-xl translate-x-full group-hover:translate-0 transition-all duration-300"></span>
            <span className="relative  text-[16px] z-10 text-[#ffffff] group-hover:text-[#0071ff] transition-all duration-300"> Contact Sales </span>
        </button> 

    </div>
  );
};

export default Navbar;
