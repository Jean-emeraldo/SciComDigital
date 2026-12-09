import { useState } from "react";
import { Home, Search, User, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Accueil", href: "/", icon: Home },
  { label: "Services", href: "/services" },
  { label: "Actualités", href: "/actualites" },
  { label: "Annonces", href: "/annonces" },
  { label: "À propos", href: "/#apropos" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071326]/90 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          {/* Icône graphique stylisée (tu peux la remplacer par ton image logo si tu l'as en asset) */}
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-cyan-400/50 bg-[#0b1f3f] shadow-[0_0_15px_rgba(34,211,238,0.3)]">
            <div className="flex items-end gap-0.5">
              <span className="h-2.5 w-1 rounded-t bg-cyan-400"></span>
              <span className="h-4 w-1 rounded-t bg-emerald-400"></span>
              <span className="h-5 w-1 rounded-t bg-blue-500"></span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold leading-tight tracking-tight">
              <span className="text-white">SciCom </span>
              <span className="text-[#10d4a4]">Digital</span>
            </span>
            <span className="text-[10px] tracking-wide text-slate-300">
              Science • Communication • Innovation
            </span>
          </div>
        </Link>

        {/* Liens de navigation (Desktop) */}
        <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                    location.pathname === link.href
                      ? "bg-[#1473e6] text-white shadow-[0_0_15px_rgba(20,115,230,0.5)]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Barre de recherche & Bouton Connexion (Desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="w-44 rounded-full border border-white/15 bg-white/5 py-2 pl-9 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:w-56 focus:border-cyan-400/60 focus:bg-white/10 xl:w-52"
            />
          </div>

          <Link to="/connexion" className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-md transition hover:bg-slate-100 active:scale-95">
            <User className="h-4 w-4 text-slate-800" />
            <span>Se connecter</span>
          </Link>
        </div>

        {/* Bouton Menu Mobile */}
        <button
          className="rounded-lg p-2 text-slate-200 hover:bg-white/10 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Menu Mobile Déroulant */}
      {open && (
        <div className="space-y-4 border-t border-white/10 bg-[#071326] px-6 py-5 lg:hidden">
          {/* Recherche sur mobile */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="w-full rounded-full border border-white/15 bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-cyan-400"
            />
          </div>

          <ul className="space-y-1.5">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium ${
                      location.pathname === link.href
                        ? "bg-[#1473e6] text-white"
                        : "text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {Icon && <Icon className="h-4 w-4" />}
                      {link.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link to="/connexion" onClick={() => setOpen(false)} className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-semibold text-slate-900">
            <User className="h-4 w-4" />
            <span>Se connecter</span>
          </Link>
        </div>
      )}
    </header>
  );
}
