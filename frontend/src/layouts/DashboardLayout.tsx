import { useState } from "react";
import { Bell, LogOut, Menu, Search, X } from "lucide-react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { navigation } from "../dashboard/dashboardData";
import { signOut } from "../auth";
import { getCurrentUser } from "../api";

export default function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const userName = currentUser?.name ?? "Administrateur";
  const initials = userName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  const handleSignOut = () => {
    signOut();
    navigate("/connexion", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col bg-[#071326] text-white lg:flex">
        <Link to="/" className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#10d4a4] to-[#1473e6] text-sm font-black text-white shadow-lg shadow-emerald-500/20">SD</span>
          <span><strong className="block text-sm tracking-tight">SciCom <span className="text-[#10d4a4]">Digital</span></strong><span className="mt-0.5 block text-[10px] text-slate-400">Espace de gestion</span></span>
        </Link>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">Menu principal</p>
          <nav className="space-y-1">
            {navigation.map(({ label, to, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${isActive ? "bg-[#10d4a4]/15 text-[#53e8c1]" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
                <Icon className="h-[17px] w-[17px] shrink-0" />
                <span>{label}</span>
                {label === "Assistant IA" && <span className="ml-auto rounded-md bg-[#10d4a4]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#53e8c1]">IA</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0c2740] to-[#0b1c31] p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10d4a4]/15 text-[#53e8c1]"><Bell className="h-4 w-4" /></div>
            <p className="mt-3 text-xs font-semibold text-white">Votre espace est prêt</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">Organisez vos publications depuis un seul endroit.</p>
            <Link to="/dashboard/annonces/creer" className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#53e8c1] hover:text-white">Créer un contenu <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#071326] p-5 text-white lg:hidden">
          <div className="mb-8 flex items-center justify-between"><Link to="/" onClick={() => setMobileMenuOpen(false)} className="font-bold">SciCom <span className="text-[#10d4a4]">Digital</span></Link><button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Fermer le menu" className="rounded-lg p-2 hover:bg-white/10"><X className="h-5 w-5" /></button></div>
          <nav className="space-y-1">{navigation.map(({ label, to, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${isActive ? "bg-[#10d4a4]/15 text-[#53e8c1]" : "text-slate-300 hover:bg-white/5"}`}><Icon className="h-4 w-4" />{label}</NavLink>)}</nav>
        </div>
      )}

      <div className="min-h-screen lg:pl-[252px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Ouvrir le menu" onClick={() => setMobileMenuOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu className="h-5 w-5" /></button>
            <div className="relative hidden sm:block"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input aria-label="Rechercher" placeholder="Rechercher..." className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-emerald-400 focus:bg-white" /></div>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <button type="button" aria-label="Notifications" className="relative rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"><Bell className="h-[18px] w-[18px]" /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-[#10b981]" /></button>
            <span className="hidden h-8 w-px bg-slate-200 sm:block" />
            <div className="flex items-center gap-2.5 rounded-xl py-1 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9f4ed] text-xs font-bold text-[#0f766e]">{initials || "AD"}</span>
              <span className="hidden sm:block"><strong className="block text-xs font-semibold text-slate-800">{userName}</strong><span className="text-[10px] text-slate-400">{currentUser?.email ?? "Administrateur"}</span></span>
              <button type="button" onClick={handleSignOut} className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700" title="Se déconnecter"><LogOut className="h-4 w-4" /><span className="hidden md:inline">Quitter</span></button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9"><Outlet /></main>
      </div>
    </div>
  );
}