import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import CartToast from "./components/CartToast.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Care from "./pages/Care.jsx";
import Benefits from "./pages/Benefits.jsx";
import Sets from "./pages/Sets.jsx";
import Extras from "./pages/Extras.jsx";
import Shop from "./pages/Shop.jsx";
import CustomPots from "./pages/CustomPots.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Navbar />
      <Routes>
        {/* One element for both paths keeps the stage mounted while it animates */}
        <Route element={<Home />}>
          <Route path="/" element={null} />
          <Route path="/product/:id" element={null} />
        </Route>
        <Route element={<Sets />}>
          <Route path="/sets" element={null} />
          <Route path="/sets/:id" element={null} />
        </Route>
        <Route path="/extras" element={<Extras />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/pots" element={<CustomPots />} />
        <Route path="/about" element={<About />} />
        <Route path="/care" element={<Care />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CartDrawer />
      <CartToast />
    </CartProvider>
  );
}
