import React from 'react';
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { logout } from '../Data/authSlice';
import { useDispatch , useSelector} from 'react-redux';

const Navbar = ({ 
  showBackArrow = false, 
  backPath = "/", 
  backText, 
  hideWishlist = false,
  hideViewcart = false
}) => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("authUser");
    navigate("/"); 
  };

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

          {/* Top bar */}
          <div className="top-bar h-10 w-full bg-black flex justify-center items-center">
            <p className="font-satoshi text-white text-xs font-extralight text-center px-4">
              sign up and get 20% off on your first order. 
              <span className='ml-1'><b><u>Sign Up Now</u></b></span>
            </p>
          </div>

          {/* Navbar */}
          <div className="searchbar-content relative flex justify-center items-center bg-white h-20 px-4 md:px-0">

            {/* Back Button */}
            {showBackArrow && (
              <button
                onClick={() => navigate(backPath)}
                className="absolute left-4 flex items-center gap-2 px-3 py-2 rounded-full border border-black/10 hover:bg-black hover:text-white cursor-pointer"
              >
                <ArrowLeft size={20} />
                {backText && (
                  <span className="font-satoshi text-sm whitespace-nowrap hidden sm:inline">
                    {backText}
                  </span>
                )}
              </button>
            )}

            {/* Main Content */}
            <div className='content flex items-center w-full max-w-400 gap-4 px-2'>

              {/* LEFT SIDE */}
              <div className="flex items-center gap-4">
                <h3 className='font-integral font-extrabold text-[24px] md:text-[32px]'>SHOP.CO</h3>
                {/* Nav links — hidden on mobile */}
                <h5 className='font-satoshi text-base hidden lg:block'>Shop</h5>
                <h5 className='font-satoshi text-base hidden lg:block'>On Sale</h5>
                <h5 className='font-satoshi text-base hidden lg:block'>New Arrivals</h5>
                <h5 className='font-satoshi text-base hidden lg:block'>Brands</h5>
              </div>

              {/* CENTER SEARCH — hidden on small, visible md+ */}
              <input
                type="text"
                placeholder='🔍︎ Search for products...'
                className='font-satoshi bg-[rgba(240,240,240,1)] flex-1 rounded-full py-2 px-4 hidden md:block'
              />

              {/* RIGHT SIDE — desktop buttons */}
              <div className="hidden md:flex items-center gap-3">

                {/* Cart */}
                {!hideViewcart && (
                <button
                  className="font-satoshi group flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer"
                  onClick={() => navigate('/figma4')}
                >
                  <ShoppingCart size={20} 
                             className="text-black group-hover:text-white group-hover:fill-white"/>
                  <span className="hidden lg:inline">View Cart</span>
                </button>
                )}

                {/* Wishlist */}
                {!hideWishlist && (
                  <button
                    className="font-satoshi group flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer"
                    onClick={() => navigate('/wishlist')}
                  >
                    <Heart size={20} 
                       className="text-black group-hover:text-white group-hover:fill-white"/>
                    <span className="hidden lg:inline">View Wishlist</span>
                  </button>
                )}

                {/* Login / Logout */}
                {auth.loggedIn ? (
                  <>
                    <button
                      className="font-satoshi group flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer"
                      onClick={handleLogout}
                    >
                        <User size={20} 
                             className="text-black group-hover:text-white group-hover:fill-white"/>
                      Logout
                    </button>

                    <span className="font-satoshi text-sm bg-black/10 px-3 py-2 rounded-full">
                      {auth.name}
                    </span>
                  </>
                ) : (
                  <button
                    className="font-satoshi group flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer"
                    onClick={() => navigate('/')}
                  >
                    <User size={20} 
                          className="text-black group-hover:text-white group-hover:fill-white"/>
                    Log in
                  </button>
                )}

              </div>

              {/* MOBILE: hamburger icon */}
              <button
                className="md:hidden ml-auto p-2"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {menuOpen && (
            <div className="md:hidden bg-white border-t border-black/10 px-5 py-4 flex flex-col gap-3 z-50">
              {/* Search */}
              <input
                type="text"
                placeholder='🔍︎ Search for products...'
                className='font-satoshi bg-[rgba(240,240,240,1)] w-full rounded-full py-2 px-4'
              />

              {/* Nav links */}
              <div className="flex flex-col gap-2 font-satoshi text-base">
                <span>Shop</span>
                <span>On Sale</span>
                <span>New Arrivals</span>
                <span>Brands</span>
              </div>

              {/* Cart */}
              {!hideViewcart && (
                <button
                  className="font-satoshi flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer w-full"
                  onClick={() => { navigate('/figma4'); setMenuOpen(false); }}
                >
                  <ShoppingCart size={20} />
                  View Cart
                </button>
              )}

              {/* Wishlist */}
              {!hideWishlist && (
                <button
                  className="font-satoshi flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer w-full"
                  onClick={() => { navigate('/wishlist'); setMenuOpen(false); }}
                >
                  <Heart size={20} />
                  View Wishlist
                </button>
              )}

              {/* Login / Logout */}
              {auth.loggedIn ? (
                <>
                  <button
                    className="font-satoshi flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer w-full"
                    onClick={() => { handleLogout(); setMenuOpen(false); }}
                  >
                    <User size={20} />
                    Logout
                  </button>
                  <span className="font-satoshi text-sm bg-black/10 px-3 py-2 rounded-full text-center">
                    {auth.name}
                  </span>
                </>
              ) : (
                <button
                  className="font-satoshi flex items-center gap-2 text-sm font-normal bg-white border border-black/10 px-4 py-2 rounded-full hover:bg-black hover:text-white cursor-pointer w-full"
                  onClick={() => { navigate('/'); setMenuOpen(false); }}
                >
                  <User size={20} />
                  Log in
                </button>
              )}
            </div>
          )}

        </div>    
      </div>
    </>
  );
}

export default Navbar;