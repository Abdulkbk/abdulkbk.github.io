"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { name: "home", href: "#home" },
  { name: "about", href: "#about" },
  { name: "skills", href: "#skills" },
  { name: "projects", href: "#projects" },
  { name: "books", href: "/books" },
  { name: "contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.3,
      rootMargin: "-100px 0px -100px 0px",
    });

    navLinks.forEach((link) => {
      if (link.href.startsWith("#")) {
        const element = document.querySelector(link.href);
        if (element) observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0d0d0d]/95 backdrop-blur-sm border-b border-[#2a2a2a]"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a
          href="#home"
          className="text-lg md:text-xl font-bold tracking-wider hover:text-[#00d4ff] transition-colors"
        >
          <span className="text-[#00d4ff]">&lt;</span>
          <span className="text-[#e0e0e0]">abdulkbk</span>
          <span className="text-[#00d4ff]">/&gt;</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`relative text-sm uppercase tracking-widest transition-all duration-300 ${
                  activeSection === link.name.toLowerCase()
                    ? "text-[#00d4ff]"
                    : "text-[#8a8a8a] hover:text-[#e0e0e0]"
                }`}
              >
                <span className="text-[#00ff9f] mr-1">$</span>
                {link.name}
                {activeSection === link.name.toLowerCase() && (
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-linear-to-r from-[#00d4ff] to-[#ff0090]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 text-[#00d4ff]"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-current transition-transform duration-300 ${
              isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-current transition-opacity duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-current transition-transform duration-300 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-[#0d0d0d]/98 border-b border-[#2a2a2a] transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <ul className="container py-6 space-y-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-sm uppercase tracking-widest py-2 ${
                  activeSection === link.name.toLowerCase()
                    ? "text-[#00d4ff]"
                    : "text-[#8a8a8a]"
                }`}
              >
                <span className="text-[#00ff9f] mr-2">$</span>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
