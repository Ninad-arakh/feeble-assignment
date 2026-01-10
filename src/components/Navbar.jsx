import { useRef } from "react";
import logo from "/logo.svg";
import { useGSAP } from "@gsap/react";
import { navbarAnimation } from "../animations/navbar.animation";

const Navbar = () => {

  const navRef = useRef(null)

  useGSAP(() => {
    navbarAnimation(navRef)
  },[])
  
  return (
    <header ref={navRef} className="absolute top-10 left-1/2 z-20 -translate-x-1/2 ">
      <nav className="flex w-300 items-center justify-between rounded-full bg-white px-5 pl-6 py-5 shadow-2xs">
        <img src={logo} alt="Feeble logo" className="h-8.5 w-[106.94px]" />

        <ul className="flex gap-4.5 text-[16px] text-[#8C97A8]">
          {["How it Works", "Pricing", "Use Case", "FAQ"].map((item) => (
            <li key={item}>
              <a className="cursor-default px-3 py-2 tracking-[0.1px] hover:text-black">
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Contact Sales Button */}
        <button className="relative flex items-center overflow-hidden rounded-full bg-[#007AFF] px-4.5 py-2 text-[16px] text-white -tracking-[2%] group hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] focus:outline-none">
          <span className="absolute inset-0 translate-x-full rounded-xl bg-white transition-all duration-400 group-hover:translate-x-0" />

          <span className="relative z-10 text-white transition-all duration-400 group-hover:text-[#0071ff]">
            Contact Sales
          </span>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
