import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Care from "./pages/Care.jsx";
import Shop from "./pages/Shop.jsx";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#F7F5F0] font-sans text-[#111]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/care" element={<Care />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
    </div>
  );
}
