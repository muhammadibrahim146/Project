import React from "react";
import { motion } from "framer-motion";

import Fram19 from "../assets/Frame19.png";
import Frame20 from "../assets/Frame20.png";
import Frame21 from "../assets/Frame21.png";
import Frame22 from "../assets/Frame22.png";
import Background6 from "../assets/Background6.png";

import ScrollRevealText from "./ScrollRevealText";
import Footer from "./Footeruse";



const Section5 = () => {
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
      {/* Heading */}
      <motion.div {...fadeUpDelay(1)}>
        <p className="text-center text-xl font-medium mt-10">
          Customers
        </p>

        <ScrollRevealText
          as="p"
          text="Our load bank customers (2023-2024)"
          className="text-center text-4xl lg:text-[48px] font-medium mt-6"
          baseColor="#9CA3AF"
          revealColor="#000000"
        />
      </motion.div>

      {/* Logos Section */}
      <div className="w-full py-14">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-wrap justify-center gap-0">
            {[Fram19, Frame20, Frame21, Frame22].map((img, idx) => (
              <motion.div
                key={idx}
                {...fadeUpDelay(1.05 + idx * 0.1)}
                className="
                  w-full
                  sm:w-[48%]
                  md:w-[25%]
                  p-4
                  rounded-lg
                "
              >
                <img
                  src={img}
                  alt={`Client ${idx + 1}`}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Background */}
      <motion.div {...fadeUpDelay(1.3)}>
        <img
          src={Background6}
          alt="Background"
          className="w-full h-auto object-cover"
        />
      </motion.div>
      <motion.div {...fadeUpDelay(1.3)}>
      <Footer/>
      </motion.div>
    </>
  );
};

export default Section5;
