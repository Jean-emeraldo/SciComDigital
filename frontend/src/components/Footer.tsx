import { useState, type FormEvent } from "react";

import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "/services" },
  { label: "Actualités", href: "/actualites" },
  { label: "Annonces", href: "/annonces" },
  { label: "À propos", href: "/#apropos" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer id="contact" className="bg-[#051020] text-slate-300">
      {/* Barre principale */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-b border-white/10 px-6 py-6 xl:flex-row">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-cyan-400/50 bg-[#0b1f3f]">
            <div className="flex items-end gap-0.5">
              <span className="h-2 w-1 rounded-t bg-cyan-400"></span>
              <span className="h-3.5 w-1 rounded-t bg-emerald-400"></span>
              <span className="h-4.5 w-1 rounded-t bg-blue-500"></span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold leading-tight tracking-tight">
              <span className="text-white">SciCom </span>
              <span className="text-[#10d4a4]">Digital</span>
            </span>
            <span className="text-[9px] tracking-wide text-slate-400">
              Science • Communication • Innovation
            </span>
          </div>
        </Link>

        {/* Liens de navigation avec séparateurs verticaux */}
        <nav className="flex flex-wrap items-center justify-center gap-y-2 text-xs font-medium text-slate-200 sm:text-sm">
          {navLinks.map((link, idx) => (
            <div key={link.label} className="flex items-center">
              <Link to={link.href} className="px-3 transition hover:text-[#10d4a4]">
                {link.label}
              </Link>
              {idx < navLinks.length - 1 && (
                <span className="text-white/25">|</span>
              )}
            </div>
          ))}
        </nav>

        {/* Réseaux sociaux & Newsletter */}
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          {/* Icônes réseaux sociaux (Facebook, YouTube, X, LinkedIn) */}
          <div className="flex items-center gap-3.5 text-white">
            {/* Facebook */}
            <a
              href="#"
              aria-label="Facebook"
              className="transition hover:text-[#10d4a4]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="#"
              aria-label="YouTube"
              className="transition hover:text-[#10d4a4]"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* X (Twitter) */}
            <a
              href="#"
              aria-label="X"
              className="transition hover:text-[#10d4a4]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="transition hover:text-[#10d4a4]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>

          {/* Formulaire Newsletter */}
          <form
            onSubmit={handleSubscribe}
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            <div className="flex items-center gap-1.5 text-xs font-medium text-white">
              <Mail className="h-4 w-4 text-slate-300" />
              <span>Newsletter : Restez informé</span>
            </div>

            <div className="flex items-center gap-1.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={subscribed ? "Merci !" : "Votre email"}
                className="w-36 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs text-white placeholder-slate-400 outline-none transition focus:border-[#10d4a4] sm:w-44"
              />
              <button
                type="submit"
                className="rounded-full bg-[#10b981] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#059669] active:scale-95"
              >
                S'abonner
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Barre inférieure (Copyright & Slogan) */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-slate-400 sm:flex-row">
        <div className="hidden sm:block sm:w-1/3" />

        <p className="text-center">
          © 2025 SciCom Digital. Tous droits réservés.
        </p>

        <p className="text-right font-medium text-[#10d4a4] sm:w-1/3">
          <span className="italic">Ensemble</span> pour un avenir numérique et durable 🌱
        </p>
      </div>
    </footer>
  );
}
