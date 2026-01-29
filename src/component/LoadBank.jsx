import load from "../assets/load.jpg";
import man from "../assets/man.png";
import { motion } from "framer-motion";
 const fadeUpDelay = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay },
  });
const LoadBanks = () => {
  return (
    <section className="bg-[#FF414F] py-16 px-4 mt-20  lg:-ml-10 xl:-ml-20">
      < motion.div  {...fadeUpDelay(0.8)}className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
<div className="flex flex-col ">
        <div className="relative">
          <img
            src={load}
            alt="Load Bank"
            className="w-full rounded-xl"
          />

          {/* Man Image - Responsive */}
          <div className=" p-1 sm:p-2    absolute -bottom-4 sm:-bottom-6 md:-bottom-10 -right-4 sm:-right-0 md:-right-4  lg:-right-10 rounded-lg shadow-lg">
            <img src={man} alt="Engineer" className="  rounded-xl sm:w-[100px] w-[108px] lg:w-[308px]  md:w-[208px]" />
          </div>
        </div>
</div>
        {/* RIGHT CONTENT */}
        <div className="text-white">
          <p className="text-sm opacity-90">Trusted & Affordable</p>
          <h1 className="text-3xl lg:text-[47px] font-medium mt-2 mb-8">
            Benefits of smart load banks
          </h1>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-[20px] mb-1">Minimized Setup Time</h3>
              <p className="text-sm opacity-90">
                Certified professionals with years of solar installation experience.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-[20px] mb-1">Automated Transition</h3>
              <p className="text-sm opacity-90">
                Reducing transition time from 20 minutes to less than 30 seconds.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-[20px] mb-1">Graph Printing</h3>
              <p className="text-sm opacity-90">
                Allows users to print graphs for analysis and reporting.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-[20px] mb-1">Real-time Data</h3>
              <p className="text-sm opacity-90">
                Simultaneously monitors load, voltage, current, and temperature.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-[20px] mb-1">Smart Monitoring and Control</h3>
              <p className="text-sm opacity-90">
                Advanced monitoring system accessible via tablet or mobile device.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-[20px] mb-1">Wireless Connectivity</h3>
              <p className="text-sm opacity-90">
                Connects to a central control console through wireless access point.
              </p>
            </div>

            <div className="sm:col-span-2">
              <h3 className="font-medium text-[20px] mb-1">Environmentally Friendly</h3>
              <p className="text-sm opacity-90">
                Reducing carbon footprint.
              </p>
            </div>
          </div>
        </div>

      </ motion.div>
    </section>
  );
};

export default LoadBanks;

