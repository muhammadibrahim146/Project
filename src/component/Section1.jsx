import React, { useRef } from "react";
import Container from "../assets/Container.png";
import Rectangle from "../assets/Rectangle.png";
import { motion } from "framer-motion";
import { useScroll } from "framer-motion";
import { useTransform } from "framer-motion";
/* ===============================

   Scroll Reveal Text Component
================================ */
 const fadeUpDelay = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay },
  });
const ScrollRevealText = ({
  text,
  as: Tag = "p",
  className = "",
  baseColor = "#9CA3AF",
  revealColor = "#000000",
}) => {
  const ref = useRef(null);
  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 35%"],
  });

  return (
    <Tag
      ref={ref}
      className={`${className}`}
    >
      {words.map((word, i) => {
        const color = useTransform(
          scrollYProgress,
          [i / words.length, (i + 1) / words.length],
          [baseColor, revealColor]
        );

        return (
          <motion.span
            key={i}
            style={{ color }}
            className="inline-block mr-2"
          >
            {word}
          </motion.span>
        );
      })}
    </Tag>
  );
};


/* ===============================
   Section 1 Component
================================ */
const Section1 = () => {
  return (
    < motion.div {...fadeUpDelay(0.8)} className="flex flex-col lg:flex-row gap-10 lg:gap-16 mt-20 items-center md:items-start">
      
      {/* ================= Image Section ================= */}
      <div className="relative flex lg:ml-0 md:ml-10 lg:-mt-12">
        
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
      < motion.div 
      {...fadeUpDelay(0.7)}
      className="max-w-xl">
        <p className="text-sm text-gray-500 mb-3">Our products</p>

        <ScrollRevealText
          as="h2"
          text="Server Hall Load banks"
          className="text-3xl md:text-4xl lg:text-5xl font-semibold mt-7"
        />

        <p className="text-gray-600 leading-relaxed mt-5 lg:text-lg">
          Designed with High precision machines.
        </p>
        <p className="text-gray-600 leading-relaxed lg:text-lg">
          Heavy Duty Fans for Continuous operation @170CFM / KW
        </p>
        <p className="text-gray-600 leading-relaxed lg:text-lg">
          PROTECTION OFFERED : MINIATURE CIRCUIT BREAKERS FOR ALL STEPS
        </p>
        <p className="text-gray-600 leading-relaxed lg:text-lg">
          Fuse protection for Fan
        </p>
        <p className="text-gray-600 leading-relaxed lg:text-lg">
          High Temperature withstand wires (Glass Fibre insulated wires)
        </p>
        <p className="text-gray-600 leading-relaxed lg:text-lg">
          Available in Rack mount Design up to 6KW
        </p>
        <p className="text-gray-600 leading-relaxed lg:text-lg">
          Above 6KW Pedestal mounting with
        </p>

        <hr className="my-6" />

        <ul className="space-y-4 text-gray-700 mb-8">
          <li>
            <span className="text-red-500 font-bold mr-2">✓</span>
            Range: 6KW – 9KW – 12KW – 12.6KW – 18KW
          </li>
          <li>
            <span className="text-red-500 font-bold mr-2">✓</span>
            Generator Test Banks: 100KW – 200KW
          </li>
          <li>
            <span className="text-red-500 font-bold mr-2">✓</span>
            IEC Plug 3 Pin – 32A with 3 Meter Long wire
          </li>
        </ul>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="bg-red-600 hover:bg-red-700 transition text-white px-8 py-3 rounded-md font-medium"
        >
          Get a Quote
        </motion.button>
    </motion.div>
      </motion.div>
  

  );
};

export default Section1;
