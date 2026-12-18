"use client";

import { useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { COMPANY } from "@/lib/company";

const links = [
  ["#portfolio", "Ukázky"],
  ["#vyhody", "Služby a cena"],
  ["#jak-pracujeme", "Jak to probíhá"],
  ["#o-mne", "O mně"],
  ["#kontakt", "Kontakt"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/95 backdrop-blur-md"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap flex h-17 items-center justify-between gap-4 lg:h-20">
        <a className="wordmark" href="#obsah" onClick={() => setOpen(false)}>Bryslo</a>
        <a className="ml-auto flex items-center gap-2 py-3 text-sm font-medium lg:hidden" href={COMPANY.phoneHref}>
          <Phone size={16} aria-hidden /> Zavolat
        </a>
        <button
          type="button" ref={toggle} className="p-2.5 lg:hidden"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open} aria-controls="navigace" onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigace" aria-label="Hlavní navigace"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] flex-col overflow-y-auto border-b border-white/10 bg-zinc-950 px-6 py-4 lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-8 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}
              className="py-3 text-[15px] font-medium text-zinc-300 hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <a href="#kontakt" className="primary max-lg:hidden!">Poptat web</a>
      </div>
    </header>
  );
}
