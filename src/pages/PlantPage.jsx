import { Navigate, useParams } from "react-router-dom";
import Stage from "../components/Stage.jsx";
import Details from "../components/Details.jsx";
import Footer from "../components/Footer.jsx";
import { useCatalogue } from "../lib/useCatalogue.js";

/** One plant on a page of its own. Switched off: nothing leads here until App.jsx has its route again. */
export default function PlantPage() {
  const { id } = useParams();
  const { plants } = useCatalogue();
  const plant = plants.find((p) => p.id === id);
  if (!plant) return <Navigate to="/shop" replace />;
  return (
    <main>
      <Stage activeId={id} items={plants} home="/shop" back="All succulents" />
      <Details product={plant} />
      <Footer />
    </main>
  );
}
