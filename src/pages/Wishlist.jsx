import React from "react";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../Data/wishlistSlice';
import { Trash2 } from 'lucide-react';
import { Star } from 'lucide-react'


const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(state => state.wishlist.wishlistItems);

  const handleDelete = (id) => {
    dispatch(removeFromWishlist(id));
  };

  const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={25}
          className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}
        />
      ))}
      <span className="font-satoshi text-sm text-black/60 ml-1">{rating}/5</span>
    </div>
  )
} 
  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <div className='main-page'>
        <div className='main-content'>

          <Navbar 
            showBackArrow={true} 
            backPath="/figma" 
            backText="Back to Home"
            hideWishlist={true}
          />

          <section className="flex flex-col justify-center items-center gap-6 px-4 sm:px-6">
            <h2 className="font-integral text-[32px] sm:text-[40px] font-extrabold">YOUR WISHLIST</h2>

            <div className="w-full max-w-5xl border h-auto border-black/10 rounded-2xl p-5 flex flex-col justify-center items-center gap-5">
              {wishlistItems.length === 0 ? (
                <p className="text-sm text-black/50">Your Wishlist is empty.</p>
              ) : (
                <>
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="w-full">
                      {/* Stack on mobile, row on sm+ */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-3 gap-4">

                        {/* Image */}
                        <img src={item.image} className="h-52 w-52 sm:h-70 sm:w-70 rounded-xl shrink-0" />

                        {/* Right content */}
                        <div className="flex flex-col w-full sm:ml-8">

                          {/* Name + Remove */}
                          <div className="flex justify-between items-start w-full">
                            <h3 className="font-satoshi font-bold text-xl sm:text-3xl">{item.name}</h3>
                            <button onClick={() => handleDelete(item.id)}>
                              <Trash2 strokeWidth={2.5} className="w-5 h-5 text-red-500" />
                            </button>
                          </div>

                            <div className=' mt-3'>
                           <StarRating rating={item.rating} />
                          </div>

                            <p className="font-satoshi text-sm sm:text-base font-normal text-black/60 mt-3">
                            {item.description}
                           </p>


                          {/* Size */}
                          <p className="text-base sm:text-lg font-semibold text-black/50 mt-3">
                            <span className="text-black/70">Size : </span>{item.selectedSize}
                          </p>

                          {/* Color */}
                          <p className="text-base sm:text-lg font-semibold text-black/50 mt-3">
                            <span className="text-black/70">Color : </span>{item.color}
                          </p>

                          {/* Price */}
                          <div className="flex items-center gap-3 mt-2">
                            <h2 className="font-satoshi font-bold text-xl sm:text-2xl text-black">${item.price}</h2>
                              {item.oldPrice && (
                                <span className="font-satoshi text-lg sm:text-xl text-black/30 line-through">${item.oldPrice}</span>
                              )}
                              {item.discount && (
                                <span className="font-satoshi text-xs text-red-500 bg-red-100 px-2 py-1 rounded-full">
                                  {item.discount}%
                                </span>
                              )}
                          </div>

                        </div>
                      </div>
                      <div className="flex items-center border-t mt-3 border-black/10"></div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </section>

        </div>
      </div>
    </>
  );
};

export default Wishlist;