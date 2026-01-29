import React from 'react'
import Home from "../component/Home.jsx";
import About from "../component/About.jsx";
import Line from "../component/Line.jsx";
import Section1 from "../component/Section1.jsx";
import MovingStrip from "../component/MovingStrip.jsx";
import Section2 from "../component/Section2.jsx";
import LoadBanks from "../component/LoadBank.jsx";
import Section3 from "../component/Section3.jsx";
import Section4 from "../component/Section4.jsx";
import Section5 from "../component/Section5.jsx";

import Container7 from "../assets/Container7.png";
import Container8 from "../assets/Container8.png";
import Container9 from "../assets/Container9.png";

const Homepage = () => {
  return (
    <>
               <Home />
              <About/>
              <Line />
              <Section1 />
              <MovingStrip />
              <Section2 />
              <LoadBanks />
              <Section3
                Container7={Container7}
                Container8={Container8}
                Container9={Container9}
              />
              <Section4 />
              <Section5 />
  </>
  )
}

export default Homepage