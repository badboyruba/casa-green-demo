"use client";
import { useState } from "react";

const navLinks = [
  { name: "Sobre Nosotros", href: "/sobre-nosotros" },
  { name: "Proyectos", href: "/proyectos" },
  { name: "Lotes", href: "/lotes" },
  { name: "Blog", href: "/blog" },
  { name: "Contacto", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 relative">
        {/* Logo și Brand */}
        <a href="/" className="flex items-center z-50">
          <img
            src="/logo-casa-green.png"
            alt="Casa Green Logo"
            className="w-10 h-10 mr-2 flex-shrink-0"
          />
          <span className="text-xl font-extrabold text-green-800 leading-5">
            Casa<br />Green
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-4 ml-6">
          {/* INICIO ca buton care deschide pagina de logare */}
          <a
            href="/login"
            className="bg-green-700 text-white font-bold px-4 py-2 rounded hover:bg-green-800 transition shadow"
          >
            Inicio
          </a>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-green-800 font-bold hover:text-green-600 px-2 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded focus:outline-none"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <div className={`w-6 h-0.5 bg-green-800 mb-1 transition-all duration-200 ${open ? "rotate-45 translate-y-2" : ""}`}></div>
          <div className={`w-6 h-0.5 bg-green-800 mb-1 transition-all duration-200 ${open ? "opacity-0" : ""}`}></div>
          <div className={`w-6 h-0.5 bg-green-800 transition-all duration-200 ${open ? "-rotate-45 -translate-y-2" : ""}`}></div>
        </button>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 overflow-hidden ${
            open ? "max-h-[450px] py-4" : "max-h-0 py-0"
          }`}
          style={{ zIndex: 40 }}
        >
          <div className="flex flex-col items-center space-y-3">
            {/* INICIO ca buton */}
            <a
              href="/login"
              className="w-11/12 bg-green-700 text-white font-bold px-4 py-2 rounded hover:bg-green-800 transition shadow text-center"
              onClick={() => setOpen(false)}
            >
              Inicio
            </a>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-green-800 font-bold text-lg hover:text-green-600 transition"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
