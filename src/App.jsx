import { BrowserRouter, Routes, Route } from "react-router-dom";


import Homepage from "./pages/Homepage.jsx";
import About from "./pages/About.jsx";

function App() {
  return (
    
      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
           <Homepage/> 
          }
        />


        {/* ABOUT PAGE */}
        <Route path="/about" element={<About/>} />

      </Routes>
    
  );
}

export default App;

