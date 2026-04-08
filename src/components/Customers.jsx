import React from 'react'
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah M.',
    rating: 5,
    text: `"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."`,
  },
  {
    id: 2,
    name: 'Alex K.',
    rating: 5,
    text: `"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."`,
  },
  {
    id: 3,
    name: 'James L.',
    rating: 5,
    text: `"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."`,
  },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-1 mb-3">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={16}
        className={
          star <= rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'fill-gray-200 text-gray-200'
        }
      />
    ))}
  </div>
);

const HappyCustomers = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <section className="bg-white py-16 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">

          <h2 className="font-integral font-extrabold text-3xl sm:text-4xl md:text-5xl text-black leading-tight">
            OUR HAPPY CUSTOMERS
          </h2>

          {/* Arrows */}
          <div className="flex gap-2 self-start md:self-auto">
            <button className="w-10 h-10 flex items-center justify-center border border-black/10 rounded-full hover:bg-black hover:text-white transition">
              <ArrowLeft size={18} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center border border-black/10 rounded-full hover:bg-black hover:text-white transition">
              <ArrowRight size={18} />
            </button>
          </div>

        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border border-black/10 rounded-2xl p-5 sm:p-6 md:p-8"
            >

              <StarRating rating={review.rating} />

              <div className="mb-3">
                <span className="font-satoshi font-bold text-lg md:text-xl text-black">
                  {review.name}
                </span>
              </div>

              <p className="font-satoshi text-sm sm:text-base md:text-[17px] text-black/60 leading-relaxed">
                {review.text}
              </p>

            </div>
          ))}
        </div>

      </section>
    </>
  );
};

export default HappyCustomers;