import { useState } from "react";

const links = ["Home", "About", "Menu", "Reviews", "Contact"];

export default function Navbar({ count, onCartClick }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-stone-900/95 backdrop-blur text-white">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 h-16">
        <a href="#home" className="text-xl font-bold tracking-wide">Brew &amp; Bean</a>

        <ul className="hidden md:flex gap-8 text-sm">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-amber-400">{l}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button onClick={onCartClick} className="relative bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded-full text-sm font-medium">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-stone-900 text-xs w-5 h-5 rounded-full grid place-items-center font-bold">{count}</span>
            )}
          </button>
          <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden bg-stone-900 px-5 pb-4 space-y-3">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-1">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
