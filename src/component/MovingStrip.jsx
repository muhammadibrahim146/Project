import React from "react";
import { motion } from "framer-motion";
import Svg from "../assets/Svg.png"
const StripIcon = () => (
 <img src={Svg} alt="Strip Icon" className="w-8 h-8" />
);

const StripText = ({ text }) => (
  <span className="text-[#EF3341] text-xl md:text-3xl lg:text-5xl font-semibold">
    {text}
  </span>
);

const MovingStrip = () => {
  return (
    <div className="relative w-full overflow-hidden h-[70px] md:h-[90px] bg-[#FDE0E2] flex items-center mt-8">

      <motion.div
        className="flex w-max items-center gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: window.innerWidth < 768 ? 14 : 8, // 🔥 mobile slow, desktop fast
        }}
      >
        {[1, 2].map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-16 whitespace-nowrap"
          >
            <StripText text="Panel Installation" />
            <StripIcon />
            <StripText text="Energy Storage Systems" />
            <StripIcon />
            <StripText text="Off-Grid Solution" />
          </div>
        ))}
      </motion.div>

    </div>
  );
};
export default MovingStrip
