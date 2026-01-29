import React from 'react'
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useState,useEffect } from 'react';
import { animate } from 'framer-motion';
import {
  motion,
  
  useScroll,
  useTransform,

} from "framer-motion";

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
const ScrollRevealAnimatedLine = ({ text, delay = 0 }) => {
  const ref = useRef(null);
  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 35%"],
  });

  const color = useTransform(
    scrollYProgress,
    [0, 1],
    ["#9CA3AF", "#000000"]
  );

  return (
    <>
      {/* MOBILE */}
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.06, delayChildren: delay }}
        className="block md:hidden text-[17px] font-bold leading-relaxed text-black"
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 4 },
              visible: { opacity: 1, y: 0 },
            }}
            className="inline-block mr-1"
          >
            {word}
          </motion.span>
        ))}
      </motion.p>

      {/* TABLET + DESKTOP */}
      <motion.p
        ref={ref}
        style={{ color }}
        className="hidden md:block text-[24px] font-semibold leading-snug"
      >
        {text}
      </motion.p>
    </>
  );
};
const CountUp = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.floor(v)),
    });

    return () => controls.stop();
  }, [isInView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};
const About = () => {
  return (
    <  motion.div {...fadeUpDelay(0.6)}  className="flex flex-col lg:flex-row justify-start gap-8 lg:gap-24 px-4 lg:px-0 mt-8 overflow-x-hidden max-w-lvw ml-8">
      
      {/* Left Section */}
      <div className="max-w-3xl text-lg font-normal lg:ml-7">
        About Us
      </div>

      {/* Right Section */}
      <div className="flex flex-col gap-6">
        
        {/* About Text */}
        <div className="lg:pl-20 xl:pl-32 font-semibold">
          <p className="max-w-4xl lg:text-5xl text-xl">
              <ScrollRevealAnimatedLine
              text="We at ECOM Engineers Pvt. Ltd are mass producers of resistive load banks."
            />

            <ScrollRevealAnimatedLine
              text="Ranging from 6 KW up to 200 KW, these load banks are essential for"
              delay={0.05}
            />

            <ScrollRevealAnimatedLine
              text="integrated system testing in datacentre server halls, battery test discharge,"
              delay={0.1}
            />

            <ScrollRevealAnimatedLine
              text="generator testing, electric vehicle battery discharge and power supplies."
              delay={0.15}
            />

            <ScrollRevealAnimatedLine
              text="Testing solutions for EV & Hybrid Vehicles."
              delay={0.2}
            />
          </p>
        </div>

        {/* Stats */}
        <div>
          <div className="flex flex-col lg:flex-row gap-10  md:flex-row">
            
            <div className="lg:pl-20 xl:pl-32 mt-6 font-normal">
               <h2 className="text-4xl font-bold text-black">
              <CountUp to={100} suffix="K+" />
            </h2>
              <p className="text-gray-500 text-lg font-normal mt-2 ">Panels Installed</p>
            </div>

            <div className="lg:pl-20 xl:pl-32 mt-6 font-bold">
                <h2 className="text-4xl font-bold text-black">
              <CountUp to={25} suffix="K+" />
            </h2>
              <p className="text-gray-500 text-lg font-normal mt-2">Plants Powered</p>
            </div>

            <div className="lg:pl-20 xl:pl-32 mt-6 font-bold">
                <h2 className="text-4xl font-bold text-black">
              <CountUp to={16} suffix="K+" />
            </h2>
              <p className="text-gray-500 text-lg font-normal mt-2">Years Of Expertise</p>
            </div>

          </div>
        </div>

      </div>

    </ motion.div>
  )
}

export default About

