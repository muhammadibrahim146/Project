
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// ScrollReveal Wrapper Component for Text Only
const ScrollReveal = ({ children, className = "" }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 30%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [20, 0]);

  return (
    <motion.div ref={ref} style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
};
 const fadeUpDelay = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay },
  });
// Main Projects Section
const Section3 = ({ Container7, Container8, Container9 }) => {
  return (
    <motion.section {...fadeUpDelay(0.8)} className="py-12 px-4 md:px-12 lg:px-24">
      
      {/* Heading */}
      <ScrollReveal className="mt-5">
        <p className="text-center text-xl font-medium">Our Projects</p>
      </ScrollReveal>

      {/* Project Title */}
      <ScrollReveal>
        <p className="text-black text-center lg:text-[48px] text-4xl font-medium mt-3">
          BULK LOAD BANK 500KW<span>-3200KW Resistive or</span>
        </p>
        <p className="text-black text-center lg:text-[48px]  text-4xl font-medium mt-0">
          With 0.8PF for generator<span> testing.440V -11KV</span>
        </p>
      </ScrollReveal>

      {/* Description */}
      <ScrollReveal className="mt-5">
        <p className="text-center text-xl text-[#606060]">
          Ecom Engineers have successfully delivered and commissioned 11KV2MW
        </p>
        <p className="text-center text-xl text-[#606060]">
          Load Banks to Customer in INDIA
        </p>
      </ScrollReveal>

      {/* Customer Logos */}
      <div className=" lg:-ml-16 xl:-ml-20 mt-5">
     <div className="mt-8 px-0">
  <div className="flex flex-wrap justify-center  md:gap-2 lg:gap-4">
    {[Container7, Container8, Container9].map((img, idx) => (
      <img
        key={idx}
        src={img}
        alt={`Customer ${idx}`}
        className="
           sm:w-56 md:w-60 lg:w-90 xl:w-[409px]h-[493px] 2xl:w-96
          
          object-contain
        "
      />
    ))}
  </div>
</div>
</div>
      

    </ motion.section>
  );
};

export default Section3;


