import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import TopBar from "./Topbar";

import logoImage from "../assets/Group.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      
<TopBar/>
     
        {/* FIXED NAVBAR */}
        <nav className=" top-0 left-0 w-full z-50  border-b border-b-white ">
          <div className="flex items-center px-6 py-3">
            
            {/* Logo */}
            <div className="flex items-center lg:ml-8">
              <img src={logoImage} alt="Logo" className="h-14 w-auto" />
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-8 text-white font-semibold">
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/contact", label: "Contact" },
              ].map((item, idx) => (
                <li key={idx}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `hover:text-yellow-400 ${
                        isActive ? "text-yellow-400 font-bold" : ""
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Mobile Hamburger */}
            <div className="md:hidden ml-auto">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white"
              >
                {isOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <ul className="md:hidden flex flex-col items-center gap-4 py-6 bg-black/80 text-white">
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/contact", label: "Contact" },
              ].map((item, idx) => (
                <li key={idx}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-yellow-400"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </nav>

        {/* HERO CONTENT (navbar ke niche space) */}
        <div className="pt-32 px-6 text-white">
          {/* yahan tera hero section content aayega */}
        </div>
    
    </>
  );
};

export default Navbar;

