"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#27272a]/60 bg-[#09090b]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
        <a href="#" className="group flex items-center gap-1.5 text-2xl font-bold tracking-tight text-white">
          <span className="transition-all duration-300 hover:text-white hover:drop-shadow-[0_0_12px_rgba(225,29,72,0.8)]">Bryslo</span>
          <span className="h-2 w-2 rounded-full bg-[#e11d48] transition-transform duration-300 group-hover:scale-125 animate-pulse" />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-base lg:text-lg font-medium text-[#a1a1aa]">
          <a href="#vyhody" className="transition-colors hover:text-white">Výhody</a>
          <a href="#jak-pracujeme" className="transition-colors hover:text-white">Jak pracujeme</a>
          <a href="#portfolio" className="transition-colors hover:text-white">Portfolio</a>
          <a href="#kontakt" className="transition-colors hover:text-white">Kontakty</a>
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#kontakt"
            className="relative inline-flex items-center justify-center rounded-xl bg-[#be123c] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#e11d48]/20 transition-all duration-300 hover:bg-[#9f1239] hover:shadow-xl hover:shadow-[#e11d48]/30 active:scale-95"
          >
            Nezávazná poptávka
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#a1a1aa] hover:text-white focus:outline-none"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="border-b border-[#27272a] bg-[#09090b]/95 px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4 text-base font-medium text-[#a1a1aa]">
            <a href="#vyhody" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Výhody</a>
            <a href="#jak-pracujeme" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Jak pracujeme</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Portfolio</a>
            <a href="#kontakt" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Kontakty</a>
            <a
              href="#kontakt"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center rounded-xl bg-[#be123c] py-3 font-semibold text-white hover:bg-[#9f1239]"
            >
              Poptat web
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
