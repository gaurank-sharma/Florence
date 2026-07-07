import { Routes, Route, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Header from "./components/header";
import Footer from "./components/footer";
import Preloader from "./components/loading";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);
  return null;
}

function App() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const preloaderShown = sessionStorage.getItem("preloaderShown");
    if (!preloaderShown) {
      setLoading(true);
      const t = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem("preloaderShown", "true");
      }, 4400);
      return () => clearTimeout(t);
    }
  }, []);

  if (loading) return <Preloader />;

  return (
    <div className="bg-cream">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
