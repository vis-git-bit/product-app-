import React from 'react'
import { useDispatch } from 'react-redux';
import { setSelectedProduct } from '../Data/productSlice';
import { useNavigate } from 'react-router-dom'
import { Star } from 'lucide-react'

const TopSelling = [
  {
    id: 1,
    name: 'Vertical Stripped Shirt',
    color: 'Green',
    price: 212,
    oldPrice: 232,
    discount: -20,
    rating: 5.0,
    image: '/im-5.png',
    description: 'A stylish vertical striped shirt made from soft, breathable fabric. Perfect for casual outings or office wear.',
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
    selectedSize: 'Large',
    
  },
  {
    id: 2,
    name: 'Courage Graphic Tshirt',
    color:'orange',
    price: 145,
    oldPrice: null,
    discount: null,
    rating: 4,
    image: '/im-6.png',
    description: 'Trendy graphic t-shirt with a bold design. Comfortable and lightweight, ideal for everyday wear.',
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
    selectedSize: 'Large',
   
  },
  {
    id: 3,
    name: 'Loose Fit Shorts',
    color: 'Blue',
    price: 80,
    oldPrice: null,
    discount: null,
    rating: 3.0,
    image: '/im-7.png',
    description: 'Relaxed-fit bermuda shorts for a casual summer look. Soft fabric ensures comfort all day long.',
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
    selectedSize: 'Large',
   
  },
  {
    id: 4,
    name: 'Faded Skinny Jeans',
    color:'black',
    price: 210,
    oldPrice: null,
    discount: null,
    rating: 4.5,
    image: '/im-8.png',
    description: 'Modern skinny jeans with a faded wash. Durable denim that offers both style and comfort.',
     sizes: ['Small', 'Medium', 'Large', 'X-Large'],
    selectedSize: 'Large',
    
  },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[1,2,3,4,5].map((star)=>(
      <Star key={star} size={16}
        className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}
      />
    ))}
    <span className="font-satoshi text-sm text-black/60 ml-1">{rating}/5</span>
  </div>
)

const Sec4 = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return (
    <section className="bg-white py-16 border-t border-black/10 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24">

      {/* Heading */}
      <h2 className="font-integral font-extrabold text-3xl sm:text-4xl md:text-5xl text-black text-center mb-10 md:mb-14">
        TOP SELLING
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TopSelling.map((top) => (
          <div key={top.id}>

            {/* Image */}
            <div className="rounded-2xl overflow-hidden mb-4">
              <img
                src={top.image}
                alt={top.name}
              className="w-full h-auto sm:h-80 md:h-100 object-contain sm:object-cover rounded-2xl"
              />
            </div>

            {/* Name */}
            <p className="font-satoshi text-[20px] md:text-[25px] font-bold text-black mb-3">
              {top.name}
            </p>

            {/* Rating */}
            <StarRating rating={top.rating} />

            {/* Price */}
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-3">
                <span className="font-satoshi font-bold text-xl md:text-2xl">
                  ${top.price}
                </span>

                {top.oldPrice && (
                  <span className="text-lg md:text-xl text-black/30 line-through">
                    ${top.oldPrice}
                  </span>
                )}

                {top.discount && (
                  <span className="text-xs text-red-500 bg-red-100 px-2 py-1 rounded-full">
                    {top.discount}%
                  </span>
                )}
              </div>

              <button
                className="font-satoshi text-sm md:text-base text-white bg-black px-4 md:px-6 py-2 rounded-full"
                onClick={() => {
                  dispatch(setSelectedProduct(top));
                  navigate('/figma2', { state: { product: top } });
                }}
              >
                Shop Now
              </button>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default Sec4;