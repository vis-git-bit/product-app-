import React from "react";
import Navbar from "../components/Navbar";
import Section1 from "../components/Section1";
import RR from "../components/RR";
import Like from "../components/Like";
import Footer from "../components/Footer";

const Figma2 = () => {

  
  return (

    <>
   
      <Navbar showBackArrow={true} backPath="/figma" />
      <Section1 />
      <RR />
      <Like />
      <Footer />
     
  

     </>  
  );
}

export default Figma2;