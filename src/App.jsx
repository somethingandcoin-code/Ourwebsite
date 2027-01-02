import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Navbar from "./components/Navbar.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import CartToast from "./components/CartToast.jsx";
import { closeUp } from "./data/products.js";
import Home from "./pages/Home.jsx";
// import PlantPage from "./pages/PlantPage.jsx";
import About from "./pages/About.jsx";
import Care from "./pages/Care.jsx";
import Benefits from "./pages/Benefits.jsx";
import Sets from "./pages/Sets.jsx";
import Shelf from "./pages/Shelf.jsx";
import Make from "./pages/Make.jsx";
import Tray from "./components/room/Tray.jsx";
import { TrayProvider } from "./context/TrayContext.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import ReturnGiftsPage from "./pages/ReturnGiftsPage.jsx";
import CustomPots from "./pages/CustomPots.jsx";

function ScrollToTop() {
  const { pathname, hash, state } = useLocation();
  useEffect(() => {
    if (state?.walked) return; // scrolled there, so already in the right place
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

const SHOP_NAME = "Something & Co";
const TITLES = {
  "/shop": "Succulents", "/shop/pots": "Pots", "/shop/miniatures": "Miniatures", "/sets": "Kits and sets", "/make": "Make your own",
  "/pots": "Design a 3D printed pot", "/return-gifts": "Return gifts", "/about": "About", "/care": "Plant care", "/benefits": "Why keep a succulent",
  "/checkout": "Checkout", "/order": "Your order",
};

/** Names each page in the browser tab, in history and for screen readers. */
function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const name = TITLES[pathname] || (pathname.startsWith("/sets/") && TITLES["/sets"]);
    document.title = name ? `${name} | ${SHOP_NAME}` : `${SHOP_NAME} | Succulents, pots and miniatures in Bengaluru`;
  }, [pathname]);
  return null;
}

/** The first stop for anyone using a keyboard, so the menu doesn't have to be passed on every page. */
function SkipLink() {
  const skip = (e) => {
    e.preventDefault();
    const main = document.querySelector("main");
    main?.setAttribute("tabindex", "-1");
    main?.focus({ preventScroll: true });
    main?.scrollIntoView();
  };
  return <a href="#main" onClick={skip} className="skip-link">Skip to the page</a>;
}

/** Old links to a single plant open its close-up in the room. */
function ToShelf() {
  const { id } = useParams();
  return <Navigate to={closeUp({ id, category: "plants" })} replace />;
}

export default function App() {
  return (
    <CartProvider>
    <TrayProvider>
      <SkipLink />
      <ScrollToTop />
      <PageTitle />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* The single-plant page is switched off: a plant is shown on its shelf instead, and old links go there.
            To bring it back, use this in place of the two routes around it, and see PlantPage.jsx and pathFor in data/products.js.
        <Route path="/product/:id" element={<PlantPage />} /> */}
        <Route path="/product/:id" element={<ToShelf />} />
        <Route element={<Sets />}>
          <Route path="/sets" element={null} />
          <Route path="/sets/:id" element={null} />
        </Route>
        {/* One walk through all three, so the address changes without the rooms starting over */}
        <Route element={<Shelf />}>
          <Route path="/shop" element={null} />
          <Route path="/shop/pots" element={null} />
          <Route path="/shop/miniatures" element={null} />
        </Route>
        <Route path="/extras" element={<Navigate to="/shop/pots" replace />} />
        <Route path="/make" element={<Make />} />
        <Route path="/pots" element={<CustomPots />} />
        <Route path="/return-gifts" element={<ReturnGiftsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/care" element={<Care />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CartDrawer />
      <CartToast />
      <Tray />
    </TrayProvider>
    </CartProvider>
  );
}
