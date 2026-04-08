import React from 'react'
import { useNavigate } from "react-router-dom";
import { Star } from 'lucide-react'

const toplikes = [
  {
    id: 1,
    name: 'Polo With Contrast Trims',
    price: 212,
    oldPrice: 242,
    discount:-20,
    rating: 4.5,
    image: '/i-1.png',
  },
  {
    id: 2,
    name: 'Gradient Graphic T-shirt',
    price: 145,
    oldPrice: null,
    discount: null,
    rating: 3.5,
    image: '/i-2.png',
  },
  {
    id: 3,
    name: 'Polo with Tiping details',
    price: 180,
    oldPrice: null,
    discount: null,
    rating: 4.5,
    image: '/i-3.png',
  },
  {
    id: 4,
    name: 'Black Striped T-shirt',
    price: 120,
    oldPrice: 150,
    discount: -30,
    rating: 4.5,
    image: '/i-4.png',
  },
]

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
        
          className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}
        />
      ))}
      <span className="font-satoshi text-sm text-black/60 ml-1">{rating}/5</span>
    </div>
  )
}

const Like = () => {
  const navigate = useNavigate()
  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <section className="bg-white py-16 px-4 sm:px-10 md:px-25">

        {/* Heading row — stacks on mobile */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 mb-6 md:mb-0">
        <h2 className="font-integral font-extrabold text-3xl sm:text-4xl md:text-5xl text-black md:mb-14">
       YOU MIGHT ALSO LIKE
        </h2>
        <button className="font-satoshi text-sm font-medium bg-white text-black border border-black/10 cursor-pointer px-6 py-2 rounded-full sm:mb-10 hover:bg-black hover:text-white"
           onClick={() => navigate('/figma3')}>
            View More
        </button>
        </div>

        {/* Product Grid — 1 col mobile, 2 col sm, 4 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {toplikes.map((toplike) => (
            <div key={toplike.id}>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden mb-4">
              <img
                src={toplike.image}
                alt={toplike.name}
                className="w-full h-auto rounded-2xl mb-4 sm:h-80 md:h-100 object-cover object-center"
               
              />
              </div>

              {/* Name */}
              <p className="font-satoshi text-[20px] md:text-[25px] font-bold text-black mb-2">{toplike.name}</p>

              {/* Stars */}
              <StarRating rating={toplike.rating} />

              {/* Price */}
              <div className="flex items-center gap-3 mt-2">
                <span className="font-satoshi font-bold text-xl md:text-2xl text-black">${toplike.price}</span>
                {toplike.oldPrice && (
                  <span className="font-satoshi text-lg md:text-xl text-black/30 line-through">${toplike.oldPrice}</span>
                )}
                {toplike.discount && (
                  <span className="font-satoshi text-xs text-red-500 bg-red-100 px-2 py-1 rounded-full">
                    {toplike.discount}%
                  </span>
                )}
              
           </div>   
          </div>
          ))}
        </div>

      </section>
    </>
  )
}

export default Like 