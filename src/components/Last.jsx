import React from 'react';
import { Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity } from '../Data/cartSlice';
import { Star } from 'lucide-react'

const Last = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.cartItems);

  const handleIncrease = (index) => {
    const currentQty = cartItems[index].quantity || 1;
    dispatch(updateQuantity({ index, quantity: currentQty + 1 }));
  };

  const handleDecrease = (index) => {
    const currentQty = cartItems[index].quantity || 1;
    if (currentQty > 1) {
      dispatch(updateQuantity({ index, quantity: currentQty - 1 }));
    }
  };

  const handleDelete = (index) => {
    dispatch(removeFromCart(index));
  };

  const Deliveryfee = 15;

  const subtotal = cartItems.reduce((total, item) => {
    const qty = item.quantity || 1;
    const priceWithDiscount = item.discount
      ? item.price * (1 - item.discount / 100)
      : item.price;
    return total + priceWithDiscount * qty;
  }, 0);

  const totalDiscount = cartItems.reduce((total, item) => {
    const qty = item.quantity || 1;
    return item.discount
      ? total + item.price * (item.discount / 100) * qty
      : total;
  }, 0);

  const total = cartItems.length > 0 ? subtotal + Deliveryfee : 0;

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={15}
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

      <section className="flex justify-center items-center px-4 sm:px-6">
        {/* Stack on mobile, side by side on lg */}
        <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-20 mb-20 w-full max-w-7xl">

          {/* LEFT — Cart Items */}
          <div className="left-side w-full">
            <h2 className="font-integral text-[32px] sm:text-[40px] font-extrabold mt-10 lg:mt-17.5 mb-5">YOUR CART</h2>

            <div className="w-full lg:w-180 border h-auto border-black/10 rounded-2xl p-5">
              {cartItems.length === 0 ? (
                <div className="main-div flex justify-center items-center gap-0">
                  <p className="text-sm text-black/50">Your cart is empty.</p>
                </div>
              ) : (
                <>
                  {cartItems.map((item, index) => (
                    <div key={index}>
                      <div className="main-div flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center mt-3">

                        {/* Image */}
                        <div className="image shrink-0">
                          <img src={item.image} className="h-40 w-40 sm:h-60 sm:w-60 rounded-xl" />
                        </div>

                        {/* Right content */}
                        <div className="flex flex-col w-full sm:ml-4">

                          {/* Name + Remove button */}
                          <div className="flex justify-between items-start">
                            <h3 className="font-satoshi font-bold text-lg sm:text-xl">{item.name}</h3>
                            <button onClick={() => handleDelete(index)}>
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
                          <p className="text-sm text-black/50 mt-1">
                            <span className="text-black/70">Size : </span>{item.selectedSize}
                          </p>

                          {/* Color */}
                          <p className="text-sm text-black/50">
                            <span className="text-black/70">Color : </span>{item.color}
                          </p>

                          {/* Price & Quantity */}
                          <div className="flex flex-wrap justify-between items-end w-full gap-3">
                            <div className="flex flex-wrap items-center gap-3 mt-2">
                              <h2 className="font-satoshi font-bold text-xl sm:text-2xl text-black">${item.price}</h2>
                              {item.oldPrice && (
                                <span className="font-satoshi text-lg sm:text-xl text-black/30 line-through">${item.oldPrice}</span>
                              )}
                              {item.discount && (
                                <span className="font-satoshi text-xs text-red-500 bg-red-100 px-2 py-1 rounded-full">
                                  {item.discount}%
                                </span>
                              )}
                              <div className="font-satoshi text-sm font-medium bg-[#F0F0F0] text-black px-4 sm:px-6 py-2 rounded-full flex items-center gap-4 sm:gap-6 cursor-pointer">
                                <button onClick={() => handleDecrease(index)}>-</button>
                                <span>{item.quantity || 1}</span>
                                <button onClick={() => handleIncrease(index)}>+</button>
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>
                      <div className="flex items-center border-t mt-3 border-black/10"></div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* RIGHT — Order Summary */}
          <div className="right-side w-full lg:w-150">
            <div className="mt-10 lg:mt-37 border h-auto border-black/10 rounded-2xl p-5">
              <h2 className="font-satoshi font-bold text-2xl mb-5">Order Summary</h2>

              <div className="flex justify-between items-center mb-4">
                <span className="font-satoshi text-black/60 text-base">Subtotal</span>
                <span className="font-satoshi font-bold text-base">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="font-satoshi text-black/60 text-base">Discount (-20%)</span>
                <span className="font-satoshi font-bold text-base text-red-500">${totalDiscount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center pb-4 border-b border-black/10">
                <span className="font-satoshi text-black/60 text-base">Delivery Fee</span>
                <span className="font-satoshi font-bold text-base">
                  {cartItems.length > 0 ? `$${Deliveryfee.toFixed(2)}` : `$0.00`}
                </span>
              </div>

              <div className="flex justify-between items-center mt-4 mb-6">
                <span className="font-satoshi font-bold text-xl">Total</span>
                <span className="font-satoshi font-bold text-xl">${total.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 flex-1 border border-black/10 rounded-full px-4 py-3 bg-[#F0F0F0]">
                  <input
                    type="text"
                    placeholder="Add promo code"
                    className="font-satoshi bg-transparent outline-none text-sm text-black/40 w-full"
                  />
                </div>
                <button className="font-satoshi w-24 sm:w-30 bg-black text-white font-medium px-4 sm:px-6 py-3 rounded-full text-sm">
                  Apply
                </button>
              </div>

              <button className="font-satoshi w-full bg-black text-white font-medium py-4 rounded-full text-base flex items-center justify-center gap-2">
                Go to Checkout
              </button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Last;