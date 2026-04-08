import React from 'react';

const Style = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');

        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <section className="bg-gray-100 py-10 px-4 sm:px-8 md:px-16 rounded-3xl mx-4 md:mx-16 my-10 font-satoshi">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-integral font-extrabold text-black text-center mb-8 md:mb-10">
          BROWSE BY DRESS STYLE
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 max-w-md md:max-w-full mx-auto">

          {/* Casual */}
          <div className="relative rounded-2xl overflow-hidden bg-white h-55 md:h-72.5">
            <img
              src="/boy-w-glasses-1.png"
              alt="Casual"
              className="absolute scale-x-[-1] top-1/2 -translate-y-1/2 h-[180%] w-auto object-cover"
            />
            <span className="absolute top-4 left-4 md:top-5 md:left-5 text-lg md:text-2xl font-semibold text-black">
              Casual
            </span>
          </div>

          {/* Formal */}
          <div className="relative rounded-2xl overflow-hidden bg-white h-55 md:h-72.5 md:col-span-2">
            <img
              src="/boy-w-glasses-2.png"
              alt="Formal"
              className="absolute top-1/2 -translate-y-1/2 h-[200%] w-auto object-cover"
            />
            <span className="absolute top-4 left-4 md:top-5 md:left-5 text-lg md:text-2xl font-semibold text-black">
              Formal
            </span>
          </div>

          {/* Party */}
          <div className="relative rounded-2xl overflow-hidden h-55 md:h-72.5 bg-white md:col-span-2">
            <img
              src="/girl-w-hat.png"
              alt="Party"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[115%] h-[115%] object-cover"
            />
            <span className="absolute top-4 left-4 md:top-5 md:left-5 text-lg md:text-2xl font-semibold text-black">
              Party
            </span>
          </div>

          {/* Gym */}
          <div className="relative rounded-2xl overflow-hidden h-55 md:h-72.5 bg-white">
            <img
              src="/boy-w-Gym.png"
              alt="Gym"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[115%] h-[115%] object-cover"
            />
            <span className="absolute top-4 left-4 md:top-5 md:left-5 text-lg md:text-2xl font-semibold text-black">
              Gym
            </span>
          </div>

        </div>
      </section>
    </>
  );
};

export default Style;