import React from "react";
import Navbar from "../components/Navbar";
import Last from "../components/Last";
import Footer from "../components/Footer";

const Figma4 = () => {
 
  return (
     <>
    <Navbar 
        showBackArrow={true} 
          backPath="/figma" 
          backText="Back to Home"
          hideViewcart={true}/>
    <Last />
    <Footer />
    </>  
  );
}

export default Figma4;