import { Routes, Route, Navigate } from "react-router-dom";
import SplashPage from "./pages/SplashPage";
import HomePage from "./pages/HomePage";
import ShawarmaPage from "./pages/ShawarmaPage";
import MenuPage from "./pages/MenuPage";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-black text-white">
      <Routes>
        <Route path="/" element={<SplashPage />} />

        <Route
          path="/home"
          element={
            <>
              <HomePage />
              <Footer />
            </>
          }
        />

        <Route
          path="/shawarma"
          element={
            <>
              <ShawarmaPage />
              <Footer />
            </>
          }
        />

        <Route
          path="/menu/:category"
          element={
            <>
              <MenuPage />
              <Footer />
            </>
          }
        />

        <Route
          path="/menu/shawarma/:type"
          element={
            <>
              <MenuPage />
              <Footer />
            </>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}