import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import DomesticMoving from "./pages/DomesticMoving";
import InternationalMoving from "./pages/InternationalMoving";
import OfficeRelocation from "./pages/OfficeRelocation";
import PackingServices from "./pages/PackingServices";
import WarehouseStorage from "./pages/WarehouseStorage";
import VehicleTransportation from "./pages/VehicleTransportation";
import AirCargo from "./pages/AirCargo";
import SeaCargo from "./pages/SeaCargo";
import RoadFreight from "./pages/RoadFreight";
import Tracking from "./pages/Tracking";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import ScrollToTopPage from "./components/ScrollToTopPage";
function App() {
  return (
    <>
      <ScrollToTopPage />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/domestic-moving" element={<DomesticMoving />} />
        <Route path="/international-moving" element={<InternationalMoving />} />
        <Route path="/office-relocation" element={<OfficeRelocation />} />
        <Route path="/packing-services" element={<PackingServices />} />
        <Route path="/warehouse-storage" element={<WarehouseStorage />} />
        <Route path="/vehicle-transportation" element={<VehicleTransportation />} />
        <Route path="/air-cargo" element={<AirCargo />} />
        <Route path="/sea-cargo" element={<SeaCargo />} />
        <Route path="/road-freight" element={<RoadFreight />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
       
      </Routes>
    </>
  );
}

export default App;