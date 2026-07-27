import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Care from "./pages/Care.jsx";
import Benefits from "./pages/Benefits.jsx";
import Shop from "./pages/Shop.jsx";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen w-full bg-[#F7F5F0] font-sans text-[#111]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/care" element={<Care />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
