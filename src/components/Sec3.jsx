import React from 'react'
import { useDispatch } from 'react-redux';
import { setSelectedProduct } from '../Data/productSlice';
import { useNavigate } from 'react-router-dom'
import { Star } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'T-shirt with Tape Details',
    color: 'Black',
    price: 120,
    oldPrice: null,
    discount: null,
    rating: 4.5,
    image: '/im.png',
    description: 'A premium T-shirt with tape details, soft and comfortable for everyday wear. Perfect for casual outings or layering under jackets.',
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
  
  },
  {
    id: 2,
    name: 'Skinny Fit Jeans',
    color: 'Blue',
    price: 240,
    oldPrice: 260,
    discount: -20,
    rating: 3.5,
    image: '/im-2.png',
    description: 'Classic skinny fit jeans made from premium denim. Comfortable stretch and a modern cut make these jeans a wardrobe essential.',
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
  
   
  },
  {
    id: 3,
    name: 'Checkered Shirt',
    color: 'Red',
    price: 180,
    oldPrice: null,
    discount: null,
    rating: 4.5,
    image: '/im-3.png',
    description: 'Stylish checkered shirt with soft cotton fabric. Suitable for casual and semi-formal occasions.',
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
 
   
   
  },
  {
    id: 4,
    name: 'Sleeve Striped T-shirt',
    color:'orange',
    price: 130,
    oldPrice: 160,
    discount: -30,
    rating: 4.5,
    image: '/im-4.png',
    description: 'Trendy sleeve striped T-shirt with a relaxed fit. Comfortable and perfect for everyday wear.',
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
    
    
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

const Sec3 = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  return (
    <section className="bg-white py-16 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24">

      {/* Heading */}
      <h2 className="font-integral font-extrabold text-3xl sm:text-4xl md:text-5xl text-black text-center mb-10 md:mb-14">
        NEW ARRIVALS
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((product) => (
          <div key={product.id}>

            {/* Image */}
            <div className="rounded-2xl overflow-hidden mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto sm:h-80 md:h-100 object-contain sm:object-cover rounded-2xl"
              />
            </div>

            {/* Name */}
            <p className="font-satoshi text-[20px] md:text-[25px] font-bold text-black mb-3">
              {product.name}
            </p>

            {/* Rating */}
            <StarRating rating={product.rating} />

            {/* Price */}
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-3">
                <span className="font-satoshi font-bold text-xl md:text-2xl">
                  ${product.price}
                </span>

                {product.oldPrice && (
                  <span className="text-lg md:text-xl text-black/30 line-through">
                    ${product.oldPrice}
                  </span>
                )}

                {product.discount && (
                  <span className="text-xs text-red-500 bg-red-100 px-2 py-1 rounded-full">
                    {product.discount}%
                  </span>
                )}
              </div>

              <button
                className="font-satoshi text-sm md:text-base text-white bg-black px-4 md:px-6 py-2 rounded-full"
                onClick={() => {
                  dispatch(setSelectedProduct(product));
                  navigate('/figma2', { state: { product } });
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

export default Sec3;