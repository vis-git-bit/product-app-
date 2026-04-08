import React from 'react'

const Sec1 = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <section className="bg-[#F0F0F0]">
        <div className="flex flex-col md:flex-row items-center">

          {/* LEFT */}
          <div className="w-full md:w-2/3 px-6 sm:px-12 md:px-25 py-12 md:py-25">

            <h1 className="font-integral font-extrabold text-[38px] sm:text-[50px] md:text-[64px] text-700 leading-tight md:leading-16 text-black mb-6 md:mb-10">
            FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>

            {/* <div className="flex item-center"> */}
            <p className="font-satoshi text-base leading-5.5 text-black/60 mb-8">
              Browse through our diverse range of meticulously crafted garments, designed
              to bring out your individuality and cater to your sense of style.
            </p>

            {/* <div className="vector">
              <img src="/Vector.png" alt="vector image"/>
            </div>
           </div> */}

            <button className="font-satoshi bg-black text-white text-base mt-3 font-medium px-13.5 py-4 rounded-full cursor-pointer">
              Shop Now
            </button>

            <div className="mt-7 pt-8 flex flex-wrap sm:flex-nowrap gap-6 sm:gap-8">

              <div className="flex flex-col">
                <span className="font-satoshi font-bold text-[32px] sm:text-[40px] leading-12 text-black">200+</span>
                <span className="font-satoshi text-sm text-black/60 mt-1">International Brands</span>
              </div>

              <div className="hidden sm:block w-px self-stretch bg-black/15"/>

              <div className="flex flex-col">
                <span className="font-satoshi font-bold text-[32px] sm:text-[40px] leading-12 text-black">2,000+</span>
                <span className="font-satoshi text-sm text-black/60 mt-1">High-Quality Products</span>
              </div>

              <div className="hidden sm:block w-px self-stretch bg-black/15" />

              <div className="flex flex-col">
                <span className="font-satoshi font-bold text-[32px] sm:text-[40px] leading-12 text-black">30,000+</span>
                <span className="font-satoshi text-sm text-black/60 mt-1">Happy Customers</span>
              </div>

            </div>
          </div>

          {/* RIGHT */}
          <div className="w-2/3">
            <img
              src="/boy-girl.jpg.jpg"
              alt="fashion models"
              className="w-full h-auto block max-h-250 mr-20 object-cover object-top"
            />
          </div>

        </div>
      </section>
    </>
  )
}

export default Sec1