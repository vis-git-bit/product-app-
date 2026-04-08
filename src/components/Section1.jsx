import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Check, Heart, ShoppingCart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedProduct } from '../Data/productSlice';
import { addToCart } from '../Data/cartSlice';
import { addToWishlist } from '../Data/wishlistSlice';  
import { Star } from 'lucide-react'

// Default Product 
const DefaultProduct = {
  id: 0,
  name: 'ONE LIFE GRAPHIC T-SHIRT',
  price: 260,
  oldPrice: 300,
  discount: -40,
  rating: 4.5,
  image: '/tshirt.png',
  description: 'This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style. Available in multiple colors to match your look.',
  sizes: ['Small', 'Medium', 'Large', 'X-Large'],
  selectedSize: 'Large',
  showColorOptions: true,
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

const Section1 = () => {
  const navigate = useNavigate();
  const location = useLocation();   //get product from prveious page

  const dispatch = useDispatch();
  // Get selected product and wishlist items from Redux store
  const selectedProduct = useSelector(state => state.product.selectedProduct)
  const wishlistItems = useSelector(state => state.wishlist.wishlistItems)

  const [product, setProduct] = useState(null); // Product state
  const [activeBtn, setActiveBtn] = useState(); // Active size button
  const [quantity, setQuantity] = useState(1); // Quantity

  // Increase quantity handler
  const handleIncrease = () => {
    setQuantity(prevQuantity => prevQuantity + 1);
  };

  // Decrease quantity handler (with safety check)
  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(prevQuantity => prevQuantity - 1);
    }
  };

  // Load product from location.state 
  useEffect(() => {
    if (location.state?.product) {
      dispatch(setSelectedProduct(location.state.product))
      setProduct(location.state.product)
    } else if (selectedProduct) {
      setProduct(selectedProduct)
    } else {
      setProduct(DefaultProduct)
    }
  }, []); 

  const isInWishlist = wishlistItems.some(item => item.id === product?.id)

  // Handle Add to Cart
  const handleClick = () => {
    dispatch(addToCart({ ...product, quantity }))
    navigate('/figma4')
  }

  // Handle Add to Wishlist
  const handleWishlist = () => {
    dispatch(addToWishlist(product))
  }

  const handleSizeChange = (size) => { 
    setActiveBtn(size); 
    setProduct(prev => ({ ...prev, selectedSize: size })); 
  };

  // Prevent rendering if product is not yet loaded
  if (!product) {
    return <div className="text-center py-10">Loading product...</div>;
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <section className="bg-white px-4 sm:px-10 md:px-26 py-2 pb-10">
        <div className="w-screen relative left-1/2 -translate-x-1/2 border-t border-black/10"></div>

        <div className="first-text text-lg mt-5">
          <h3>
            <span className="font-satoshi text-black/60">
              Home {'>'} Shop {'>'} Men {'>'}{' '}
            </span>
          </h3>
        </div>

       
        <div className="flex flex-col lg:flex-row gap-6 mt-5 items-center lg:items-start">

        
          <div className="hidden lg:flex flex-col gap-3">
            <img src={product.image} alt={product.name} className="w-38 h-38.5 rounded-[20px] border" />
            <img src={product.image} alt={product.name} className="w-38 h-38.5 rounded-[20px] mt-4" />
            <img src={product.image} alt={product.name} className="w-38 h-38.5 rounded-[20px] mt-4" />
          </div>

         
          <div className="rounded-2xl overflow-hidden shrink-0 lg:ml-15 w-full lg:w-auto flex justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-sm sm:max-w-md lg:w-150 h-100 sm:h-96 lg:h-130 rounded-2xl object-cover object-center"
            />
          </div>

          
          <div className="flex lg:hidden gap-2 justify-center w-full">
            <img src={product.image} alt={product.name} className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl border object-cover" />
            <img src={product.image} alt={product.name} className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl object-cover" />
            <img src={product.image} alt={product.name} className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl object-cover" />
          </div>

         
          <div className="lg:ml-15 w-full lg:w-auto">

            
            <div className="flex flex-col items-start w-full ">

              <h1 className="font-integral font-extrabold text-2xl sm:text-3xl md:text-4xl lg:ml-15  text-black">
                {product.name}
              </h1>

              <div className='lg:ml-15 mt-6'>
                <StarRating rating={product.rating} />
              </div>

              <div className="flex items-center gap-3 lg:ml-15.5 mt-6">
                <span className="font-satoshi font-bold text-[28px] md:text-[32px] text-black">
                  ${product.price}
                </span>
                {product.oldPrice && (
                  <span className="font-satoshi text-bold text-[28px] md:text-[32px] text-black/30 line-through">
                    ${product.oldPrice}
                  </span>
                )}
                {product.discount && (
                  <span className="font-satoshi font-medium text-red-500 bg-red-100 px-2 py-1 rounded-full">
                    {product.discount}%
                  </span>
                )}
              </div>

              <p className="font-satoshi text-base font-normal text-black/60 lg:ml-15.5 mt-5">
                {product.description}
              </p>

              <div className="flex items-center border-t mt-4 lg:ml-15.5 border-black/10 w-full"></div>

              <div className="flex items-center gap-4 mt-5 lg:ml-15.5">
                <h4 className="text-black/60 text-lg">Color :</h4>
                <div className="font-satoshi font-medium text-lg flex items-center justify-center">
                  {product.color}
                </div>
              </div>

              {/* Select Colors */}
              {product.id === 0 && (
                <>
                  <h4 className="text-black/60 mt-5 lg:ml-15.5">Select Colors</h4>
                  <div className="flex gap-3 lg:ml-15.5 mt-3">
                    <div className="w-10 h-10 rounded-full bg-[rgba(79,70,49,1)] flex items-center justify-center">
                      <Check className="text-white w-5 h-5" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[rgba(49,79,74,1)]"></div>
                    <div className="w-10 h-10 rounded-full bg-[rgba(49,52,79,1)]"></div>
                  </div>
                  <div className="border-t mt-4 lg:ml-15.5 border-black/10 w-full"></div>
                </>
              )}

              {/* Sizes */}
              <h4 className="font-satoshi text-lg text-black/60 mt-5 lg:ml-15.5">Choose Size</h4>
              <div className="flex flex-wrap items-center gap-3 mt-5 lg:ml-15">
                <button
                  onClick={() => handleSizeChange("small")}
                  className={`px-5 py-2 md:px-6 md:py-3 rounded-full cursor-pointer ${
                    activeBtn === "small" ? "bg-black text-white" : "bg-[#F0F0F0] text-black/60"
                  }`}
                >
                  Small
                </button>

                <button
                  onClick={() => handleSizeChange("medium")}
                  className={`px-5 py-2 md:px-6 md:py-3 rounded-full cursor-pointer ${
                    activeBtn === "medium" ? "bg-black text-white" : "bg-[#F0F0F0] text-black/60"
                  }`}
                >
                  Medium
                </button>

                <button
                  onClick={() => handleSizeChange("large")}
                  className={`px-5 py-2 md:px-6 md:py-3 rounded-full cursor-pointer ${
                    activeBtn === "large" ? "bg-black text-white" : "bg-[#F0F0F0] text-black/60"
                  }`}
                >
                  Large
                </button>

                <button
                  onClick={() => handleSizeChange("x-large")}
                  className={`px-5 py-2 md:px-6 md:py-3 rounded-full cursor-pointer ${
                    activeBtn === "x-large" ? "bg-black text-white" : "bg-[#F0F0F0] text-black/60"
                  }`}
                >
                  X-Large
                </button>
              </div>

              {/* Quantity, Wishlist, Add to Cart */}
              <div className="flex flex-wrap items-center gap-3 mt-8 lg:ml-15">
                <div className="flex items-center bg-[#F0F0F0] px-5 md:px-7 py-3 rounded-full gap-4 cursor-pointer">
                  <button className="cursor-pointer" onClick={handleDecrease}>-</button>
                  <span>{quantity}</span>
                  <button className="cursor-pointer" onClick={handleIncrease}>+</button>
                </div>

                <button
                  className={`flex items-center justify-center gap-2 font-satoshi text-sm md:text-base font-medium px-5 md:px-8 py-3 md:py-4 rounded-full cursor-pointer ${
                    isInWishlist ? 'bg-black/30 text-white' : 'bg-black text-white'
                  }`}
                  onClick={handleWishlist}
                  disabled={isInWishlist || product.id === 0}
                >
                  <Heart
                    size={24}
                    className={isInWishlist ? 'fill-red-500' : 'fill-white text-white'}
                  />
                  {isInWishlist ? 'Added to Wishlist' : 'Add to Wishlist'}
                </button>

                <button
                  className="flex items-center justify-center gap-2 font-satoshi text-sm md:text-base font-medium bg-black text-white px-5 md:px-8 py-3 md:py-4 rounded-full cursor-pointer"
                  onClick={handleClick}
                  disabled={product.id === 0}
                >
                  <ShoppingCart size={24} className="text-white" />
                  Add to Cart
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section1;