
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Schemes from "./pages/Schemes";
import Enquiry from "./pages/Enquiry";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main>
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/products" element={<Products />} />

          <Route path="/customers" element={<Customers />} />
          <Route path="/schemes" element={<Schemes />} />

          <Route path="/contact" element={<Enquiry />} />

          <Route path="/enquiry" element={<Navigate to="/contact" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </main>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
