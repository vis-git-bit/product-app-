import React from 'react'
import { Twitter, Facebook, Instagram, Github } from 'lucide-react'

const Footer = () => (
  <>
    <style>{`
      @import url('https://fonts.cdnfonts.com/css/integral-cf');
      @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
      .font-integral { font-family: 'Integral CF', sans-serif; }
      .font-satoshi  { font-family: 'Satoshi', sans-serif; }
    `}</style>
  

    {/* Footer */}
    <footer className="bg-[#F0F0F0] px-4 sm:px-5 pt-16 mt-30 pb-8">
         {/* Newsletter */}
     <div className='flex justify-center items-center'>
      <div className="bg-black w-full max-w-5xl rounded-2xl px-6 sm:px-10 md:px-16 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6 absolute 
                        -translate-y-[40%]">
        <h2 className="font-integral font-bold text-[24px] sm:text-[30px] md:text-[40px]  text-white text-center md:text-left md:mr-5 ">
          STAY UPTO DATE ABOUT <br/>
          OUR LATTEST OFFERS
        </h2>
        <div className="flex flex-col gap-3 w-full md:w-87.5 md:ml-3">
          <div className="bg-white rounded-full flex items-center px-5 py-3 gap-5">
           
            <input
              type="email"
              placeholder="Enter your email address"
              className="font-satoshi text-xs bg-transparent outline-none w-full text-black placeholder-black/40"
            />
          </div>
          <button className="font-satoshi font-medium text-xs bg-white text-black rounded-full py-3">
            Subscribe to Newsletter
          </button>
        </div>
      </div>
  </div>
      {/* <div className="flex gap-16 mb-12 mt-30"> */}

        {/* Brand */}
        <div className='flex flex-wrap justify-center items-center mt-30 gap-10 md:gap-16'>
        <div className="w-full sm:w-62.5">
          <h3 className="font-integral font-extrabold text-2xl text-black mb-4">SHOP.CO</h3>
          <p className="font-satoshi text-sm text-black/60 mb-6">
            We have clothes that suits your style and which you're proud to wear. From women to men.
          </p>
          <div className="flex gap-3">
            <button className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center ">
              <Twitter size={14} />
            </button>
            <button className="w-8 h-8 rounded-full border border-black/20 bg-black text-white flex items-center justify-center">
              <Facebook size={14} />
            </button>
            <button className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center">
              <Instagram size={14} />
            </button>
            <button className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center">
              <Github size={14} />
            </button>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-satoshi font-semibold text-base text-black mb-5">COMPANY</h4>
          <ul className="flex flex-col gap-3">
            {['About', 'Features', 'Works', 'Career'].map((item) => (
              <li key={item}>
                <span className="font-satoshi text-sm text-black/60">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="font-satoshi font-semibold text-base text-black mb-5">HELP</h4>
          <ul className="flex flex-col gap-3">
            {['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'].map((item) => (
              <li key={item}>
                <span className="font-satoshi text-sm text-black/60">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* FAQ */}
        <div>
          <h4 className="font-satoshi font-semibold text-base text-black mb-5">FAQ</h4>
          <ul className="flex flex-col gap-3">
            {['Account', 'Manage Deliveries', 'Orders', 'Payments'].map((item) => (
              <li key={item}>
                 <span className="font-satoshi text-sm text-black/60">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-satoshi font-semibold text-base uppercase text-black mb-5">RESOURCES</h4>
          <ul className="flex flex-col gap-3">
            {['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'].map((item) => (
              <li key={item}>
                <span className="font-satoshi text-sm text-black/60">{item}</span>
              </li>
            ))}
          </ul>
        </div>
          </div>
     

      {/* Bottom bar */}
      <div className="border-t border-black/10 pt-6 flex justify-center items-center mt-5">
        <p className="font-satoshi text-sm text-black/60">Shop.co © 2000-2023, All Rights Reserved</p>
      
      </div>
     
      {/* </div> */}
    </footer>
  </>
)

export default Footer