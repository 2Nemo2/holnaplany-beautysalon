"use client";
import { useState, useEffect } from "react";
const navLinks = [
  { label: "Szolgáltatások", href: "#szolgaltatasok" },
  { label: "Galéria", href: "#galeria" },
  { label: "Kapcsolat", href: "#idopont" },
];
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(249,236,232,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(200,132,122,0.15)" : "none",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <img
            src="/images/logo.svg"
            alt="Holnaplány logo"
            className="w-12 h-12"
          />
          <div className="flex flex-col leading-none">
            <span
              className="text-lg font-bold tracking-widest uppercase"
              style={{ color: "#a0524a", fontFamily: "var(--font-playfair)" }}
            >
              Holnaplány
            </span>
            <span
              className="text-sm"
              style={{
                color: "#c8847a",
                fontFamily: "var(--font-great-vibes)",
              }}
            >
              beautysalon
            </span>
          </div>
        </a>
        {/* Desktop linkek */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-widest uppercase font-semibold transition-colors duration-200 hover:opacity-70"
              style={{ color: "#a0524a" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#idopont"
            className="px-5 py-2 rounded-full text-white text-sm font-semibold tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #c8847a, #a0524a)" }}
          >
            Foglalás
          </a>
        </nav>
        {/* Hamburger gomb mobilon */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menü"
        >
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              background: "#a0524a",
              transform: menuOpen
                ? "rotate(45deg) translate(4px, 4px)"
                : "none",
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{ background: "#a0524a", opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              background: "#a0524a",
              transform: menuOpen
                ? "rotate(-45deg) translate(4px, -4px)"
                : "none",
            }}
          />
        </button>
      </div>
      {/* Mobil menü */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? "300px" : "0" }}
      >
        <nav
          className="flex flex-col items-center gap-6 py-6 px-6"
          style={{
            background: "rgba(249,236,232,0.98)",
            borderTop: "1px solid rgba(200,132,122,0.2)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-widest uppercase font-semibold"
              style={{ color: "#a0524a" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#idopont"
            className="px-8 py-3 rounded-full text-white text-sm font-semibold tracking-wide"
            style={{ background: "linear-gradient(135deg, #c8847a, #a0524a)" }}
            onClick={() => setMenuOpen(false)}
          >
            Foglalás
          </a>
        </nav>
      </div>
    </header>
  );
}
