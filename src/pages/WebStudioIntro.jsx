import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Reviews from './pages/Reviews';
import WebStudioIntro from './pages/WebStudioIntro';

const INTRO_KEY = 'ws_intro_seen';

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === 'true';
  } catch (error) {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_KEY, 'true');
  } catch (error) {
    // Storage unavailable (private mode, etc.) - intro may show again.
  }
}

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showIntro, setShowIntro] = useState(() => !hasSeenIntro());

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const handleIntroFinish = useCallback(() => {
    markIntroSeen();
    setShowIntro(false);
  }, []);

  return (
    <Router>
      {showIntro && <WebStudioIntro onFinish={handleIntroFinish} />}

      {!isOnline && (
        <div role="alert" className="offline-banner">
          You are offline. Some features may not work until you reconnect.
        </div>
      )}

      <Navbar isOnline={isOnline} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/reviews" element={<Reviews />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;