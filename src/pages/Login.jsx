import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../Data/authSlice";

const Login = () => {
   const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const correctUser ={
    phone:"9974410634",
    password:"vish@1609",
    name:"Vishwa Ghetiya"
  }

  const handlelogin = (e) => {
    e.preventDefault();
   
    if (phone === correctUser.phone && password === correctUser.password) {
      //update redux + localstorage
      dispatch(login({ phone, password, name: correctUser.name }));
       localStorage.setItem( "authUser", JSON.stringify({ phone, password, name: correctUser.name, loggedIn: true }));
      navigate("/figma");
    } else {
      console.log("wrong credentials");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/integral-cf');
        @import url('https://api.fontshare.com/v2/css?f[]=satoshi@700,500,400&display=swap');
        .font-integral { font-family: 'Integral CF', sans-serif; }
        .font-satoshi  { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <div className="relative h-screen w-screen overflow-hidden">

        {/* BACKGROUND IMAGE */}
        <img
          src="/boy-girl.jpg.jpg" 
          className="absolute inset-0 h-full w-full object-cover"
          alt="background"
        />

        {/* LIGHT OVERLAY */}
        <div className="absolute inset-0 bg-white/50"></div>

        {/* TOP LEFT BRAND */}
        <div className="absolute top-6 sm:top-8 left-4 sm:left-10 z-10">
          <h1 className="font-integral text-2xl sm:text-4xl font-extrabold text-black">
            shop.co
          </h1>
          <p className="font-satoshi text-sm sm:text-md text-black/70 mt-1">
            Everyday fashion, refined.
          </p>
        </div>

        {/*  LOGIN CARD */}
        <div className="relative z-10 flex justify-center items-center h-full">

          <div className="w-full max-w-sm sm:w-96 rounded-xl bg-white/80 backdrop-blur-md shadow-2xl">

            {/* HEADER */}
            <div className="mx-6 -mt-10 mb-4 grid h-20 place-items-center 
              rounded-xl bg-black text-white">
              <h1 className="font-integral text-xl">Log in</h1>
            </div>

            {/* FORM */}
            <form className="flex flex-col gap-4 p-6">

              {/* PHONE */}
              <div className="flex flex-col">
                <label className="font-satoshi text-sm text-black/80">
                  Enter Your Mobile Number
                </label>

                <div className="flex items-center border rounded-md mt-2 px-3">
                  <span className="text-sm text-black/70 mr-2">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="Enter mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full py-3 text-sm outline-none"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="flex flex-col relative">
                <label className="font-satoshi text-sm text-black/80">
                  Enter Your Password
                </label>

                <div className="relative mt-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full rounded-md border px-3 py-3 pr-10 text-sm outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/70"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                {/* <p className="text-xs font-satoshi text-black/60 mt-1 text-right cursor-pointer">
                  Forgot password?
                </p> */}
              </div>

              {/* BUTTON */}
              <div className="mt-3">
                  <button
              type="submit"
              className={`w-full rounded-lg bg-black py-3 text-white mt-4 ${
                phone && password ? "" : "opacity-50 cursor-not-allowed" 
              }`}
              disabled={!phone || !password}
              onClick={handlelogin}
            >
              Log in
            </button>
              </div>

              {/* GUEST
              <div className="flex justify-center mt-2">
                <p
                  onClick={() => navigate("/figma")}
                  className="font-satoshi text-sm text-black/60 cursor-pointer hover:underline"
                >
                  Continue as Guest
                </p>
              </div> */}

            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;