import React from "react";
import Navbar from "../component/Navbar";
import { motion } from "framer-motion";
import about from "../assets/about.jpg";
import Aboutsection from "../component/Aboutsection";
import MovingStrip from "../component/MovingStrip";
import ScrollRevealText from "../component/ScrollRevealText";
import OurValues from "../component/OurValues";
import Section5 from "../component/Section5";
import Topbar from "../component/Topbar";

const About = () => {
  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" },
  };

  const fadeUpDelay = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay },
  });

  return (
 <>
 
 
  {/* rest of your content */}
<div className="">
    <div
      className="relative w-full min-h-screen bg-center bg-cover"
      style={{ backgroundImage: `url(${about})` }}
    >
      {/* Overlay (sirf color ke liye) */}
      <div className="absolute inset-0 bg-[#400005]/60"></div>

      {/* Content */}
      <div className="relative z-10 ">
        <Navbar />

        <div className="flex flex-col justify-start items-start text-left px-4 sm:px-8 md:px-14 pt-28 space-y-4">
          <motion.p
            {...fadeUp}
            className="text-gray-100 text-base sm:text-lg md:text-xl font-medium"
          >
            Power your future with clean energy
          </motion.p>

          <motion.h1
            {...fadeUpDelay(0.3)}
            className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-9xl font-medium lg:mt-8  lg:-ml-4"
          >
            About Us
          </motion.h1>

          <motion.p
            {...fadeUpDelay(0.5)}
            className="text-gray-100 text-sm sm:text-base md:text-lg font-medium lg:mt-10"
          >
            Home <span className="text-red-500 mx-2">&gt;</span> About
          </motion.p>
        </div>
      </div>
    </div>
    </div>
   <Aboutsection/>
   <MovingStrip/>
   <div className="mt-10 px-6 md:px-24">
  <div className="flex flex-col md:flex-row gap-10">
    
    {/* Vision Box */}
    <motion.div
      className="flex-1 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-2xl md:text-3xl font-bold text-black mb-3">Our Vision</h2>
    <p className="text-gray-600 leading-relaxed lg:w-[514px] lg:h-[128px] font-normal text-[22px]">
  To be a trusted leader in innovative engineering solutions that power resilient infrastructure and enable the technologies of tomorrow.
</p>

    </motion.div>

    {/* Mission Box */}
    <motion.div
      className="flex-1 flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <h2 className="text-2xl md:text-3xl font-bold text-black mb-3">Our Mission</h2>
      <p className="text-gray-600 leading-relaxed lg:w-[514px] lg:h-[128px] font-normal text-[22px]">
       To design, engineer, and deliver dependable, future-ready solutions that solve complex technical challenges—through expertise, innovation, and a commitment to excellence.
      </p>
    </motion.div>

  </div>
</div>
      <div className='mt-16'>
        <p className='text-center text-xl font-medium text-black font-sans'>what makes us special</p>
     
    <ScrollRevealText
  as="h1"
  className="text-center mt-8 text-5xl font-semibold "
  baseColor="#9CA3AF"
  revealColor="#000000"
  text="Our Values" // first part, normal color after reveal
/>

</div>
 <div className='mt-5'>
        <OurValues/>

      </div>
      <Section5/>
</>
  );
};

export default About;
