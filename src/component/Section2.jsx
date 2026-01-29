import React from 'react'
import Container1 from "../assets/Container1.png";
import Container2 from "../assets/Container2.png"
import Container3 from "../assets/Container3.png"
import Container4 from "../assets/Container4.png"
import Link1 from "../assets/Link1.png"
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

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
  const Section2 = () => {
  return (
<>
< motion.div {...fadeUpDelay(0.8)}>
    <p className='text-center text-xl text-black text-semibold  font-medium mt-14'>Solar Energy Services</p>
  <ScrollRevealText
        as="h2"
        text="FEATURED PRODUCTS"
        className="text-center text-4xl lg:text-[48px] md:text-5xl font-medium tracking-widest mt-8"
      />
<p className='text-xl font-mdeium  mt-5 text-center text-[#606060]  '>Switch to solar and enjoy lower bills, clean energy, and expert service designed
   </p>
   <p className='text-center text-xl font-medium text-[#606060]'>
   for homes, businesses, and beyond
   .</p>

</motion.div>

< motion.div {...fadeUpDelay(0.8)} className='flex lg:flex-row flex-col md:flex-row  flex-wrap justify-center gap-10 rounded-[15px] mt-10'>
  <div className='flex flex-col  '>
    <img src={Container1}/>
<div class="bg-white/95 shadow-md rounded-lg p-4 mx-auto
            w-[95%] sm:w-[300px] lg:w-[370px]
            min-h-[400px] sm:min-h-[400px] lg:min-h-[500px] -mt-[50px] ">

  
  <p class="w-[95%] sm:w-[280px] lg:w-[298px] text-[18px] sm:text-[20px] lg:text-[22px] font-semibold">
      Small Portable Rack mountable . For Server Hall
  </p>

  
  <p class="w-[95%] sm:w-[300px] lg:w-[314px] text-[16px] sm:text-[18px] lg:text-[20px] 
            leading-[28px] sm:leading-[32px] lg:leading-[36px] 
            text-[#606060] mt-4">
   Capacity : 125V DC—15KW <br />
        Voltages Available : 12—150VDC & 120VAC—240VAC <br />
        Frequency : 50 / 60 Hz (Optional) <br />
        Load Type : Resistive Bank <br />
        Power Factor : 1 <br />
        Load Steps : 1KW , 2KW, 3KW <br />
        3Phase optional Splitter Box 
  </p>

</div>

  </div>
 <div className='flex flex-col'>
    <img src={Container2}/>
<div class="bg-white/95 shadow-md rounded-lg p-4 mx-auto
            w-[95%] sm:w-[300px] lg:w-[370px]
            min-h-[400px] sm:min-h-[400px] lg:min-h-[500px] -mt-[50px]">

  
  <p class="w-[95%] sm:w-[280px] lg:w-[298px] text-[18px] sm:text-[20px] lg:text-[22px] font-semibold">
      Server Hall Bank 9KW – 15KW
  </p>

  
  <p class="w-[95%] sm:w-[300px] lg:w-[314px] text-[16px] sm:text-[18px] lg:text-[20px] 
            leading-[28px] sm:leading-[32px] lg:leading-[36px] 
            text-[#606060] mt-4">
   

Capacity : 125V DC / 230 / 415V Ac 9 KW —15KW ​
Voltages Available : 240VAC / 425VAC. ​
Frequency : 50 / 60 Hz (Optional)​
Loat Type : Resistive Bank.​
Power Factor : 1​
Load Steps : ,3KW + 3KW +3 KW + 3KW + 3KW ​
SINGLE PHASE / 3 PHASE CONVERTIBLE ​
CFM : Controllable up to 1050CFM Per Bank. ​
Digital Control through webserver Software : Optional ​
  </p>

</div>

  </div>
  
 <div className='flex flex-col'>
    <img src={Container3}/>
<div class="bg-white/95 shadow-md rounded-lg p-4 mx-auto
            w-[95%] sm:w-[300px] lg:w-[370px]
            min-h-[400px] sm:min-h-[400px] lg:min-h-[500px] -mt-[50px]">

  
  <p class="w-[95%] sm:w-[280px] lg:w-[298px] text-[18px] sm:text-[20px] lg:text-[22px] font-semibold">
     SERVER HALL BANK 18KW​v
  </p>

  
  <p class="w-[95%] sm:w-[300px] lg:w-[314px] text-[16px] sm:text-[18px] lg:text-[20px] 
            leading-[28px] sm:leading-[32px] lg:leading-[36px] 
            text-[#606060] mt-4">
    OPERATING VOLTAGE : 415VAC ​ Voltages Available : 415 VAC ​ Frequency : 50 / 60 Hz​ Loat Type : Resistive Bank.​ Power Factor : 1​ Load Steps : ,4KW +2 KW , + 4KW +2KW . + 4KW +2KW ​ CFM : 3150CFM ​ Digital Control through webserver Software : Optional
      
  </p>

</div>

  </div>
   <div className='flex flex-col'>
    <img src={Link1}/>
<div class="bg-white/95 shadow-md rounded-lg p-4 mx-auto
            w-[95%] sm:w-[300px] lg:w-[370px]
            min-h-[400px] sm:min-h-[400px] lg:min-h-[500px] -mt-[50px]">

  
  <p class="w-[95%] sm:w-[280px] lg:w-[298px] text-[18px] sm:text-[20px] lg:text-[22px] font-semibold">
     18KW – 100KW Smart Load Bank
  </p>

  
  <p class="w-[95%] sm:w-[300px] lg:w-[314px] text-[16px] sm:text-[18px] lg:text-[20px] 
            leading-[28px] sm:leading-[32px] lg:leading-[36px] 
            text-[#606060] mt-4">
   Smart Monitoring and Control System <br />
        Wireless Connectivity for Remote Access <br />
        Individual or Group Switching Capability <br />
        Real-time Monitoring of Load, Voltage, and Current <br />
        Temperature Monitoring (Inlet and Outlet)
  </p>

</div>

  </div>
  <div className='flex flex-col'>
    <img src={Container4}/>
<div class="bg-white/95 shadow-md rounded-lg p-4 mx-auto
            w-[95%] sm:w-[300px] lg:w-[770px]  md:w-[350px]
            min-h-[400px] sm:min-h-[400px] lg:min-h-[500px] -mt-[50px]">

  
  <p class="w-[95%] sm:w-[280px] lg:w-[298px] text-[18px] sm:text-[20px] lg:text-[22px] font-semibold">
      Rack Design : 12.6KW
  </p>

  
  <p class="w-[95%] sm:w-[300px] lg:w-[550px] text-[16px] sm:text-[18px] lg:text-[20px] 
            leading-[28px] sm:leading-[32px] lg:leading-[36px] 
            text-[#606060] mt-4">
    DIMENSIONS : 2000MM X 500MM X 900MM <br />
        ADVANTAGE : SELF STANDING , No need for Shrouding <br />
        HIGH CFM : 3PHASE–SINGLE PHASE CONVERTIBLE 230–415V <br />
        CHENGOVER ISOLATOR INDIVIDUAL MCB FOR EACH STEP <br />
        Load steps : 3.2 KW x 4 <br />
        CFM : 160 CFM / KW <br />
        POWER WIRE : 3 MTR WITH IEC SOCKET <br />
        POWER FACTOR : 1 <br />
        LOAD TYPE : RESISTIVE <br />
        <br />
        OPTIONAL : DIGITAL CONTROLLED SOFTWARE THROUGH WEB CONTROL.
  </p>

</div>

  </div>
  </motion.div>
  
</>
  )
}

export default Section2