import React, {useState} from 'react'
import { Star } from 'lucide-react'
import faqData from '../Data/FAQdata'

const rrs= [
  {
    id: 1,
    name: 'Samantha D.',
    rating:3.5,
    text: '"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail.Its become my favrouite go-to shirt"',
    posted:"Posted on August 14, 2023" ,
},
  {
    id: 2,
    name: 'Alex M.',
    rating: 5,
    text: '"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I am quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."',
    posted:"Posted on August 15, 2023" ,
},
  {
    id: 3,
    name: 'Ethan R.',
    rating: 4.5,
    text: '"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designers touch in every aspect of this shirt."',
      posted:"Posted on August 16, 2023" ,
 },
 
  {
    id: 4,
    name: 'Olivia P.',
    rating: 5,
    text: '"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. Its evident that the designer poured their creativity into making this t-shirt stand out."',
      posted:"Posted on August 17, 2023" ,
 },
  {
    id: 5,
    name: 'Liam K.',
    rating: 5,
    text: '"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designers skill. Its like wearing a piece of art that reflects my passion for both design and fashion."',
      posted:"Posted on August 18, 2023" ,
 },
  {
    id: 6,
    name: 'Ava H.',
    rating: 4,
    text: '"I am not just wearing a t-shirt; I am wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter."',
    posted:"Posted on August 19, 2023" ,
 },
]

const StarRating = ({ rating }) => (
  <div className="flex gap-1 mb-3">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={18}
        className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}
      />
    ))}
  </div>
)



const RR = () => {
  const [activeTab, setActiveTab] = useState("reviews"); // Default open

  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

  <section className="bg-white flex justify-center px-4 sm:px-6">
  <div className="w-full max-w-6xl pt-8 flex flex-col items-center">
     {/* Tabs */}
    <div className="flex gap-8 sm:gap-20 text-2xl">
    <div
      onClick={() => setActiveTab("reviews")}
      className={`cursor-pointer font-satoshi text-[16px] sm:text-[20px] leading-5.5 ${
      activeTab === "reviews"
       ? "text-black font-semibold"
       : "text-black/60 font-medium"
     }`} >
      Ratings & Reviews
      </div>

     <div
      onClick={() => setActiveTab("faq")}
      className={`cursor-pointer font-satoshi text-[16px] sm:text-[20px] leading-5.5 ${
      activeTab === "faq"
       ? "text-black font-semibold"
       : "text-black/60 font-medium"
       }`} >
       FAQs
      </div>
      </div>

  {/* Tab Content */}
   <div className="rounded-xl w-full mt-5 overflow-hidden">
     {activeTab === "reviews" && (
      <>
      {/* 1 col on mobile, 2 cols on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full mt-4">
        {rrs.map((rr) => (
        <div key={rr.id} className="border border-black/10 rounded-2xl p-6">
        <StarRating rating={rr.rating} />
        <div className="flex items-center gap-2 mb-2">
         <span className="font-satoshi font-bold text-lg text-black">
          {rr.name}
         </span>
        </div>
       <p className="font-satoshi text-[17px] text-black/60">{rr.text}</p>
        <p className="mt-4 font-satoshi text-base font-medium text-black/60">
           {rr.posted}
         </p>
     </div>
     ))}
   </div>
    {/* <button className="font-satoshi py-4 px-6 mt-6 rounded-full font-medium bg-white text-black border border-black/10">
      Load More Reviews
    </button> */}
   </>
   )}

  {activeTab === "faq" && (
   <div className="rounded-xl w-full mt-5 overflow-hidden"> 
     {faqData.map((item, index) => ( 
    <div className="border border-black/10 bg-white"  key={index}> 
      <div className="items-center px-2 py-4 ml-4 sm:ml-7 font-bold text-lg" > 
       <p className="font-satoshi text-xl font-semibold text-black/70">{item.question}</p> 
        <p className="font-satoshi text-base font-light text-black/60">{item.answer}</p> 
      </div> 
      </div> 
   ))} 
     </div>
    )}
  </div>
   </div>
   </section>
    </>
  );
};

export default RR;