'use client';
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";

export default function RootLayout({ children }) {
  const [showSplash, setShowSplash] = useState(false);
  const [animateLogo, setAnimateLogo] = useState(false);

  useEffect(() => {
    // Doar la prima accesare, dacă nu există flag-ul în localStorage
    if (typeof window !== "undefined" && !localStorage.getItem("splashShown")) {
      setShowSplash(true);
      const timeout1 = setTimeout(() => setAnimateLogo(true), 1200);
      const timeout2 = setTimeout(() => {
        setShowSplash(false);
        localStorage.setItem("splashShown", "yes");
      }, 3200);
      return () => {
        clearTimeout(timeout1);
        clearTimeout(timeout2);
      };
    }
  }, []);

  return (
    <html lang="es">
      <body className="relative">
        <div className={`transition-opacity duration-[2000ms] ${showSplash ? "opacity-0" : "opacity-100"}`}>
          <Navbar />
          <div className="pt-20 min-h-screen flex flex-col">
            <div className="flex-grow">{children}</div>
            <Footer />
          </div>
        </div>
        {showSplash && (
          <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center">
            <img
              src="/logo-casa-green.png"
              alt="Logo Casa Green"
              className={`w-64 h-64 md:w-[400px] md:h-[400px] transition-all duration-[2000ms] ease-in-out
                ${animateLogo
                  ? "scale-[0.25] opacity-0"
                  : "scale-100 opacity-100"
                }`}
              style={{ objectFit: "contain" }}
            />
          </div>
        )}
      </body>
    </html>
  );
}
