import { BrowserRouter, Routes, Route } from "react-router-dom";
import Figma from "./pages/Figma";
import Figma2 from "./pages/Figma2";
import Figma3 from "./pages/Figma3";
import Figma4 from "./pages/Figma4";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
       <Route path="/" element={< Login />}/>
       <Route path="/figma" element={< Figma />}/>
       <Route path="/figma2" element={< Figma2 />}/>
       <Route path="/figma3" element={< Figma3 />}/>
      <Route path="/figma4" element={< Figma4 />}/>
      <Route path="/wishlist" element={< Wishlist />}/>
      
      </Routes>
    </BrowserRouter>
  );
}

export default App;
