import React from "react";
import logo from "/logo.svg";

const Navbar = () => {
  return (
    <div className="w-[62.5%] rounded-full flex justify-between items-center bg-[#ffffff] fixed top-7 left-1/2 -translate-x-1/2 pl-4.25 pr-3.5 py-[14px] shadow-2xs">
      <img src={logo} alt=" navbarLogo" className="h-[24.3px] " />

      <div className="flex gap-7 text-[11.5px] tracking-[0.1px] text-[#8C97A8]">
        <ul className="hover:text-[#000000] cursor-default">How it Works</ul>
        <ul className="hover:text-[#000000] cursor-default">Pricing</ul>
        <ul className="hover:text-[#000000] cursor-default">Use Case</ul>
        <ul className="hover:text-[#000000] cursor-default">FAQ</ul>
      </div>
      
        <button className="relative px-[12.8px] py-1.5 pt-1.75 flex items-center  rounded-full bg-[#007AFF] tracking-[0.1px] text-[#ffffff] overflow-hidden group hover:shadow-[0_0_10px_rgba(0,0,0,0.15)] focus:outline-none">
            <span className="absolute inset-0 bg-[#ffffff] rounded-xl translate-x-full group-hover:translate-0 transition-all duration-300"></span>
            <span className="relative  text-[11px] z-10 text-[#ffffff] group-hover:text-[#0071ff] transition-all duration-300"> Contact Sales </span>
        </button> 

    </div>
  );
};

export default Navbar;
