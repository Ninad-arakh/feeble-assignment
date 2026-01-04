import React from "react";
import logo from "/logo.svg";

const Navbar = () => {
  return (
    <div className="w-[62.5vw] rounded-full flex justify-between items-center bg-[#ffffff] fixed top-7 left-1/2 -translate-x-1/2 pl-4.25 pr-3.5 py-4 shadow-2xs">
      <img src={logo} alt=" navbarLogo" className="h-6 " />

      <div className="flex gap-7.25 text-xs text-[#8C97A8]">
        <ul className="hover:text-[#000000] cursor-default">How it Works</ul>
        <ul className="hover:text-[#000000] cursor-default">Pricing</ul>
        <ul className="hover:text-[#000000] cursor-default">Use Case</ul>
        <ul className="hover:text-[#000000] cursor-default">FAQ</ul>
      </div>
      
        <button className="relative text-xs px-3 py-1.5 rounded-full bg-[#007AFF] tracking-tight text-[#ffffff] overflow-hidden group hover:shadow-[0_0_10px_rgba(0,0,0,0.15)]">
            <span className="absolute inset-0 bg-[#ffffff] rounded-xl translate-x-full group-hover:translate-0 transition-all duration-300"></span>
            <span className="relative z-10 text-[#ffffff] group-hover:text-[#0071ff] transition-all duration-300"> Contact Sales </span>
        </button> 

    </div>
  );
};

export default Navbar;
