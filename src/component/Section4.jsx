import React from 'react'
import Container10 from "../assets/Container10.png"
import MovingStrip2 from './MovingStrip2'
import { motion } from 'framer-motion';
 const fadeUpDelay = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay },
  });
const Section4 = () => {
  return (
    < motion.div {...fadeUpDelay(0.8)} className="w-full bg-[#f8f4f2] relative overflow-hidden">
  {/* TOP SECTION */}
  <div className="mx-auto flex flex-col lg:flex-row items-stretch">
    {/* LEFT IMAGE */}
    <div className="w-full lg:w-[55%] h-[300px] lg:h-auto">
      <img
        src={Container10}
        alt="Load Bank"
        className="w-full h-full sm:h-[660px] object-cover"
      />
    </div>

    {/* RIGHT CONTENT */}
    <div className="w-full lg:w-[40%] bg-[#f9f5f3] px-4 sm:px-6 lg:px-0 py-6 sm:py-8 lg:py-10">
      <div>
        <p className="text-sm sm:text-base text-gray-600 mb-2">
          Trusted & Affordable
        </p>

        <h2 className="text-4xl lg:text-[48px] sm:text-3xl font-medium text-[#35404E] mb-4 sm:mb-6">
          11KV Load bank Smart feature
        </h2>

        <ul className="text-base sm:text-lg text-[#606060] leading-relaxed">
          <li>Automatic Load Ramping Program by user</li>
          <li>Monitoring & Control through tablet</li>
          <br className="hidden sm:block" />
          <li>Wireless Control Software Capable to Record And</li>
          <li>Produce Graphs for Load Switched With Respect to time</li>
          <br className="hidden sm:block" />
          <li>Safety Features: All steps Are Protected For Overcurrent/</li>
          <li>Shortcircuit / Ground Fault</li>
          <br className="hidden sm:block" />
          <li>Fan Controls: Auto Trip On Fan Motor Trip/Fan Monitoring</li>
          <li>Exhaust: Vertical</li>
          <li>IP Degree Of Protection: IP 44 Outdoor Weather Proof</li>
        </ul>
      </div>
    </div>
  </div>

  {/* 🔥 MOVING STRIP */}
  <div className="absolute bottom-0 left-0 w-full overflow-hidden bg-transparent">
    <MovingStrip2 />
  </div>
</ motion.div>
  )
}

export default Section4

