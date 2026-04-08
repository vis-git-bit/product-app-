import React from 'react';
import Navbar from '../components/Navbar';
import Sec1 from '../components/Sec1';
import Sec2 from '../components/Sec2';
import Sec3 from '../components/Sec3';
import Sec4 from '../components/Sec4';
import Style from '../components/Style';
import HappyCustomers from '../components/Customers';
import Footer from '../components/Footer';




const Figma = () => {


   return (
    <>
     <Navbar/>
    <Sec1 />  
    <Sec2/>
    <Sec3 />
    <Sec4 />
    <Style/>
    <HappyCustomers />
    <Footer />
   </>
  );
}

export default Figma;