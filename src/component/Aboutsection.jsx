import React, { useRef } from "react";
import Container from "../assets/Container.png";
import Rectangle from "../assets/Rectangle.png";
import { motion } from "framer-motion";
import ScrollRevealText from "./ScrollRevealText";
/* ===============================
   Scroll Reveal Text Component
================================ */


/* ===============================
   Section 1 Component
================================ */
 const fadeUpDelay = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay },
  });
const Aboutsection = () => {
  return (
    < motion.div {...fadeUpDelay(0.6)} className="flex flex-col lg:flex-row gap-10 lg:gap-14 mt-20 items-center">
      
      {/* ================= Image Section ================= */}
      <div className="relative flex lg:ml-0 md:ml-10 lg:-mt-16">
        
        {/* Rectangle Image (Floating Up) */}
        <motion.img
          src={Rectangle}
          alt="Rectangle"
          animate={{ y: [0, -30, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="lg:w-80  xl:w-96 md:w-80 w-52 ml-28 lg:ml-48 md:ml-48"
        />

        {/* Container Image (Floating Down) */}
        <motion.img
          src={Container}
          alt="Container"
          animate={{ y: [0, 30, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-[-20px] lg:top-[-40px] lg:w-64 xl:w-80 md:w-65 w-45 ml-3 lg:ml-5 md:ml-5"
        />
      </div>

      {/* ================= Text Section ================= */}
      <div className="max-w-xl">
        <p className="text-sm text-gray-500 mb-3">Our products</p>
<ScrollRevealText
          as="h2"
          text="Who We Are"
          className="text-3xl md:text-4xl lg:text-5xl font-semibold mt-7 w-[300px]"
        />
       
 <p className="text-gray-600 leading-relaxed  mt-6">
                 <p> Dynamic Innovations was founded with a simple belief: engineering should be reliable, intelligent, and built for the future.</p>

<p className='mt-8'>With decades of combined experience, we design and deliver advanced solutions that support critical infrastructure, power systems, and high-performance environments. From testing and commissioning to innovation-led engineering services, our work helps organisations operate with confidence in moments where failure is not an option.</p>

<p className='mt-8'>We are a people-driven company—bringing together engineers, problem solvers, experienced professionals, and emerging talent. This mix of expertise and fresh thinking allows us to remain agile, precise, and forward-looking in everything we build.</p>

<p className='mt-8'>At Dynamic Innovations, we don’t just deliver systems.
We deliver assurance, performance, and progress.
   </p>
                  </p>
        </div>
    </ motion.div>

  );
};

export default Aboutsection;
