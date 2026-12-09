import { Mail, MoreHorizontal, Plus, ShieldCheck, Users } from "lucide-react";

const team = [
  { name: "Amina Benali", email: "amina@scicom.digital", role: "Administratrice", initials: "AB", color: "bg-emerald-100 text-emerald-700" },
  { name: "Thomas Martin", email: "thomas@scicom.digital", role: "Éditeur", initials: "TM", color: "bg-blue-100 text-blue-700" },
  { name: "Sarah Diallo", email: "sarah@scicom.digital", role: "Contributrice", initials: "SD", color: "bg-violet-100 text-violet-700" },
];

export default function Utilisateurs() {
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">Espace de travail</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Utilisateurs</h1><p className="mt-2 text-sm text-slate-500">Gérez les accès et les rôles de votre équipe.</p></div><button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0b625b]"><Plus className="h-4 w-4" /> Inviter un membre</button></div>
      <div className="grid gap-4 sm:grid-cols-3"><article className="rounded-2xl border border-slate-200 bg-white p-5"><Users className="h-5 w-5 text-[#0f766e]" /><p className="mt-4 text-2xl font-bold text-slate-900">12</p><p className="mt-1 text-xs text-slate-500">Membres de l'équipe</p></article><article className="rounded-2xl border border-slate-200 bg-white p-5"><ShieldCheck className="h-5 w-5 text-blue-600" /><p className="mt-4 text-2xl font-bold text-slate-900">3</p><p className="mt-1 text-xs text-slate-500">Rôles disponibles</p></article><article className="rounded-2xl border border-slate-200 bg-white p-5"><Mail className="h-5 w-5 text-violet-600" /><p className="mt-4 text-2xl font-bold text-slate-900">2</p><p className="mt-1 text-xs text-slate-500">Invitations en attente</p></article></div>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 px-5 py-5"><h2 className="font-bold text-slate-900">Membres de l'espace</h2><p className="mt-1 text-xs text-slate-500">Les accès présentés sont des données de démonstration.</p></div><div className="divide-y divide-slate-100">{team.map((member) => <div key={member.email} className="flex items-center gap-3 px-5 py-4"><span className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${member.color}`}>{member.initials}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{member.name}</p><p className="truncate text-xs text-slate-500">{member.email}</p></div><span className="hidden rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 sm:inline-flex">{member.role}</span><button type="button" aria-label={`Options pour ${member.name}`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><MoreHorizontal className="h-4 w-4" /></button></div>)}</div></section>
    </div>
  );
}