import React, { useState } from 'react';
import { Star, Check } from 'lucide-react';
import Footer from './Footer';

const maingrids = [
  { id: 1, name: 'Gradient Graphic T-shirt', rating: 3.5, reviews: 5, price: 145, image:'/i-2.png', category: 'T-shirts', color: 'green', size: 'Large' },
  { id: 2, name: 'Polo with Tipping Details', rating: 4.5, reviews: 5, price: 180, image:'/i-3.png', category: 'T-shirts', color: 'red', size: 'Medium' },
  { id: 3, name: 'Black Striped T-shirt', rating: 5.0, reviews: 5, price: 120, original: 150, discount: -30, image:'/i-4.png', category: 'T-shirts', color: 'black', size: 'Small' },
  { id: 4, name: 'Skinny Fit Jeans', rating: 3.5, reviews: 5, price: 240, image:'/im-2.png', category: 'Jeans', color: 'blue', size: 'Large' },
  { id: 5, name: 'Checkered Shirt', rating: 4.5, reviews: 5, price: 180, image:'/im-3.png', category: 'Shirts', color: 'blue', size: 'Medium' },
  { id: 6, name: 'Sleeve Striped T-shirt', rating: 4.5, reviews: 5, price: 130, original: 160, discount: -20, image: '/im-4.png', category: 'T-shirts', color: 'yellow', size: 'Large' },
  { id: 7, name: 'Vertical Striped Shirt', rating: 5.0, reviews: 5, price: 212, original: 232, discount: -20, image: '/im-5.png', category: 'Shirts', color: 'purple', size: 'Medium' },
  { id: 8, name: 'Courage Graphic T-shirt', rating: 4.0, reviews: 5, price: 145, image: '/im-6.png', category: 'T-shirts', color: 'orange', size: 'Small' },
  { id: 9, name: 'Loose Fit Burmuda Shorts', rating: 3.0, reviews: 5, price: 80, image:'/im-7.png', category: 'Shorts', color: 'pink', size: 'Large' },
];

// Star Rating Component
const StarRating = ({ rating }) => (
  <div className="flex gap-1 mb-3">
    {[1, 2, 3, 4, 5].map(star => (
      <Star
        key={star}
        size={18}
        className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}
      />
    ))}
       <span className="font-satoshi text-sm text-black/60 ml-1">{rating}/5</span>
  </div>
);

const Main = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [appliedCategory, setAppliedCategory] = useState('');
  const [appliedColor, setAppliedColor] = useState('');
  const [appliedSize, setAppliedSize] = useState('');
  // Mobile filter drawer state
  const [showFilter, setShowFilter] = useState(false);

  // Apply filter button click
  const applyFilter = () => {
    setAppliedCategory(selectedCategory);
    setAppliedColor(selectedColor);
    setAppliedSize(selectedSize);
    setShowFilter(false); // close drawer on mobile after apply
  };

  // Filter products based on applied filters
  const filteredProducts = maingrids.filter(product => {
    const categoryMatch = appliedCategory ? product.category === appliedCategory : true;
    const colorMatch = appliedColor ? product.color === appliedColor : true;
    const sizeMatch = appliedSize ? product.size === appliedSize : true;
    return categoryMatch && colorMatch && sizeMatch;
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <section className="flex justify-center items-start">
        <div className="main-content w-full mx-auto px-4">
          {/* Breadcrumb */}
          <div className="text-lg mt-5 ml-2 sm:ml-10 md:ml-21"> 
            <h3>
              <span className='font-satoshi text-black/60'>Home {'>'} </span> Casual
            </h3> 
          </div>

          {/* Mobile: filter toggle button */}
          <div className="lg:hidden flex justify-end px-2 mt-3">
            <button
              className="font-satoshi text-sm border border-black/10 px-4 py-2 rounded-full bg-black text-white"
              onClick={() => setShowFilter(!showFilter)}
            >
              {showFilter ? 'Close Filters' : 'Show Filters'}
            </button>
          </div>

          <div className="flex gap-6 mt-5 ml-0 sm:ml-10 md:ml-20">

            {/* Left Filters — always visible on desktop, toggle on mobile */}
            <div className={`${showFilter ? 'block' : 'hidden'} lg:block w-40 h-150 lg:w-70 border lg:h-130 border-black/10 mt-2.5 rounded-2xl p-5 shrink-0`}>
              <h2 className="font-satoshi font-bold text-xl mb-4">Filters</h2>

              {/* Category */}
              <ul className='font-satoshi text-sm text-black/60 mb-4'>
                {['T-shirts', 'Shirts', 'Jeans', 'Shorts'].map(cat => (
                  <li
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex justify-between mb-3 cursor-pointer ${selectedCategory === cat ? 'font-bold text-black' : ''}`}
                  >
                    {cat}
                  </li>
                ))}
              </ul>

              <div className="border-t border-black/10 my-4"></div>

              {/* Colors */}
              <div className="mb-4">
                <h3 className="font-satoshi font-bold mb-3">Colors</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { color: 'green', bg: 'bg-green-500' },
                    { color: 'red', bg: 'bg-red-500' },
                    { color: 'yellow', bg: 'bg-yellow-400' },
                    { color: 'orange', bg: 'bg-orange-500' },
                    { color: 'blue', bg: 'bg-blue-400' },
                    { color: 'purple', bg: 'bg-purple-600' },
                    { color: 'pink', bg: 'bg-pink-500' },
                    { color: 'black', bg: 'bg-black' }
                  ].map(c => (
                    <div
                      key={c.color}
                      className={`w-8 h-8 rounded-full ${c.bg} border border-black/10 cursor-pointer flex items-center justify-center ${selectedColor === c.color ? 'ring-2 ring-white' : ''}`}
                      onClick={() => setSelectedColor(c.color)}
                    >
                      {selectedColor === c.color && <Check className="text-white w-5 h-5"/>}
                    </div>
                  ))}
                </div>
              </div>

               <div className="border-t border-black/10 my-4"></div>

              {/* Sizes */}
              <div className="mb-4">
                <h3 className="font-satoshi font-bold mb-3">Sizes</h3>
                {['Small', 'Medium', 'Large'].map(size => (
                  <button
                    key={size}  
                    onClick={() => setSelectedSize(size)}
                    className={`font-satoshi  border px-3 py-1  rounded-full ${selectedSize === size ? 'bg-black text-white' : 'bg-white text-black border-black/10'}`}
                  >
                    {size}
                  </button>
                ))}

              </div>
            

              <div className="flex justify-between items-center">
                <button
                  className="font-satoshi rounded-full w-full py-2 bg-black text-white"
                  onClick={applyFilter}
                >
                  Apply Filter
                </button>
              </div>
            </div>

            {/* Right Side - Products */}
            <div className="flex-1">
              <div className="flex justify-between mb-5">
                <h1 className="font-satoshi text-[24px] sm:text-[32px] text-2xl font-bold">Casual</h1>
                <div className="font-satoshi flex gap-2 text-sm">
                  <span className="text-base text-black/60">Showing {filteredProducts.length} Products</span>
                </div>
              </div>

              {/* 1 col mobile, 2 col sm, 3 col lg */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-17">
                {filteredProducts.map(product => (
                  <div key={product.id}>
                    {/* Image */}
                    <div className="rounded-2xl overflow-hidden mb-4 mt-5">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full block rounded-2xl mb-4 h-72 sm:h-96 lg:h-120 object-cover object-center"
                      />
                    </div>

                    {/* Name */}
                    <p className="font-satoshi text-[20px] md:text-[25px] font-bold text-black mb-2">{product.name}</p>

                    {/* Stars */}
                    <StarRating rating={product.rating} />

                    {/* Price */}
                    <div className="flex items-center gap-3 mt-2">
                      <span className="font-satoshi font-bold text-xl md:text-2xl text-black">${product.price}</span>
                      {product.original && (
                        <span className="font-satoshi text-lg md:text-xl text-black/30 line-through">${product.original}</span>
                      )}
                      {product.discount && (
                        <span className="font-satoshi text-xs text-red-500 bg-red-100 px-2 py-1 rounded-full">
                          {product.discount}%
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </section>
    </>
  );
};

export default Main;