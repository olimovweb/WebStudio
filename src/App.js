import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Services from "./pages/Services";
import Reviews from "./pages/Reviews";
import WebStudioPromo from "./pages/WebStudioPromo";


const App = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showIntro, setShowIntro] = useState(() => {
    return sessionStorage.getItem("ws_intro_seen") !== "1";
  });

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleIntroFinish = () => {
    sessionStorage.setItem("ws_intro_seen", "1");
    setShowIntro(false);
  };

  if (!isOnline) {
    return (
      <div className="offline-message">
        <div>
          <h2>Internet aloqasi uzildi</h2>
          <p>Saytdan foydalanish uchun internetni yoqing.</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      {showIntro ? (
        <WebStudioPromo onSkip={handleIntroFinish} />
      ) : (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/reviews" element={<Reviews />} />
          </Routes>
          <Footer />
        </>
      )}
    </BrowserRouter>
  );
};

export default App;