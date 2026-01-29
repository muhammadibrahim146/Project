import React from 'react'
import image from "../assets/image.png"
import Group from "../assets/Group.png"
import Navbar from './Navbar'
import TopBar from './Topbar'
import { motion } from 'framer-motion'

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
const Home = () => {
  return (
    <>
    
    <div className='relative w-full lg:h-screen h-auto   bg-center bg-cover z-20'style={{backgroundImage:`url(${image})`}}>

<Navbar/>


  <motion.div
    {...fadeUpDelay(0.4)} className="
    max-w-lvw
    mx-auto
    px-0
    lg:px-0
    relative
    z-10
    flex
    flex-col
    lg:ml-8
  
ml-5
    gap-5
    text-white
  
     
       /* Large screen left padding only */
  ">
    <p className='max-w-3xl sm:max-w-4xl lg:text-xl sm:text-lg md:text-lg lg:mt-7'>
       From 6 kW to 3.2 MW, we design and manufacture resistive and smart load banks
       for data centers, generators, EV systems, UPS, and high-voltage testing — engineered for reliability, safety, and continuous operation
    </p>
    <h1 className='lg:mt-7 text-4xl md:text-5xl lg:text-[80px]  xl:text-[111px] font-semibold'>
       RESISTIVE LOAD BANKS
    </h1>
    <motion.div
    {...fadeUpDelay(0.4)}
    className="
      
    "
  >
    <button className='bg-[#EF3341] py-4 lg:w-[200px] w-[186px] rounded-[8px] text-[18px] lg:mt-4'>
      Get Started Now
    </button>
    </motion.div>
  </motion.div>
</div>

    </>
  )
}

export default Home