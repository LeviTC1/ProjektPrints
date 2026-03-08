import { Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/Layout/SiteLayout";
import { Contact } from "./pages/Contact";
import { Embroidery } from "./pages/Embroidery";
import { Graphics } from "./pages/Graphics";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { PrintDesign } from "./pages/PrintDesign";
import { Projekts } from "./pages/Projekts";
import { Services } from "./pages/Services";
import { ShippingReturnsPolicy } from "./pages/ShippingReturnsPolicy";
import { ScrollToTop } from "./utils/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services-print-design" element={<PrintDesign />} />
          <Route path="/services-embroidery" element={<Embroidery />} />
          <Route path="/services-graphics" element={<Graphics />} />
          <Route path="/projekts" element={<Projekts />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/shipping-returns-policy" element={<ShippingReturnsPolicy />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
