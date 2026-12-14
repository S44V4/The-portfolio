import { useState } from "react";
import { Menu, X, GitFork, Link } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/10 backdrop-blur-2xl border border-white/30 rounded-2xl px-6 py-3 shadow-lg shadow-sky-900/10 hover:bg-white/20 transition-colors">
        {/* Logo */}
        <a href="#" className="font-black text-xl tracking-tight text-white">
          salwan<span className="text-sky-500">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-bold text-white hover:text-sky-300 transition-colors drop-shadow-sm"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          <a href="https://github.com/S44V4" target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-xl border border-white/20 text-white hover:text-sky-300 hover:border-white/40 hover:bg-white/10 transition-all bg-white/5">
            <GitFork className="w-4 h-4" />
          </a>
          <a href="https://linkedin.com/in/salwan-subair" target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-xl border border-white/20 text-white hover:text-sky-300 hover:border-white/40 hover:bg-white/10 transition-all bg-white/5">
            <Link className="w-4 h-4" />
          </a>
          <a href="#contact"
            className="px-5 py-2 rounded-xl bg-white text-slate-900 text-sm font-bold hover:bg-sky-100 transition-colors shadow-sm">
            Hire me
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-white hover:text-sky-300 transition-colors" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-2 max-w-7xl mx-auto bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-5 shadow-xl flex flex-col gap-4">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
              className="text-sm font-bold text-white hover:text-sky-300 transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="px-5 py-2.5 rounded-xl bg-white text-slate-900 text-sm font-bold text-center hover:bg-sky-100 transition-colors">
            Hire me
          </a>
        </div>
      )}
    </nav>
  );
}
