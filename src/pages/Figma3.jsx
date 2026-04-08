import React from 'react';
import Navbar from '../components/Navbar';
import Main from '../components/Main';

const Figma3 = () => {

  return (

    <>
      <Navbar  showBackArrow={true} 
               backPath="/figma" 
               backText="Back to Home" />
      <Main />
     
   
     </>  
  );
}

export default Figma3;