import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import GiftCardModal from "./components/GiftCardModal";
import HomePage from "./pages/HomePage";
import CateringPage from "./pages/CateringPage";

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [giftModalOpen, setGiftModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollHandler />
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catering" element={<CateringPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer
          onOpenGiftCard={() => setGiftModalOpen(true)}
          isModalOpen={giftModalOpen}
        />
        <GiftCardModal
          isOpen={giftModalOpen}
          onClose={() => setGiftModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
