import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import CartToast from "./components/CartToast.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Care from "./pages/Care.jsx";
import Benefits from "./pages/Benefits.jsx";
import Shop from "./pages/Shop.jsx";
import CustomPots from "./pages/CustomPots.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <CartProvider>
      <div className="grain min-h-screen w-full bg-cream font-sans text-ink antialiased">
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/care" element={<Care />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/pots" element={<CustomPots />} />
        </Routes>
        <CartDrawer />
        <CartToast />
      </div>
    </CartProvider>
  );
}
