import { useState } from "react";
import { Bell, Globe2, LockKeyhole, Save, SlidersHorizontal } from "lucide-react";

export default function Parametres() {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("Français");
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">Personnalisez votre espace</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Paramètres</h1><p className="mt-2 text-sm text-slate-500">Gérez vos préférences et la configuration de votre espace.</p></div>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><SlidersHorizontal className="h-5 w-5" /></span><div><h2 className="text-sm font-bold text-slate-900">Préférences générales</h2><p className="mt-1 text-xs text-slate-500">Paramètres de votre interface</p></div></div>
        <div className="divide-y divide-slate-100 px-5">
          <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><Globe2 className="h-4 w-4 text-slate-400" /><div><p className="text-sm font-medium text-slate-800">Langue</p><p className="mt-1 text-xs text-slate-500">Langue utilisée dans votre espace.</p></div></div><select value={language} onChange={(event) => { setLanguage(event.target.value); setSaved(false); }} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-emerald-400"><option>Français</option><option>English</option></select></div>
          <div className="flex items-center justify-between gap-4 py-5"><div className="flex items-center gap-3"><Bell className="h-4 w-4 text-slate-400" /><div><p className="text-sm font-medium text-slate-800">Notifications</p><p className="mt-1 text-xs text-slate-500">Recevoir des rappels de publication.</p></div></div><button type="button" role="switch" aria-checked={notifications} aria-label="Activer les notifications" onClick={() => { setNotifications((value) => !value); setSaved(false); }} className={`relative h-6 w-11 rounded-full transition ${notifications ? "bg-[#0f766e]" : "bg-slate-300"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${notifications ? "left-6" : "left-1"}`} /></button></div>
          <div className="flex items-center gap-3 py-5"><LockKeyhole className="h-4 w-4 text-slate-400" /><div><p className="text-sm font-medium text-slate-800">Comptes et intégrations</p><p className="mt-1 text-xs text-slate-500">Aucune plateforme de publication n'est connectée pour le moment.</p></div></div>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/70 px-5 py-4"><p aria-live="polite" className="text-xs text-emerald-700">{saved ? "Préférences enregistrées pour cette session." : ""}</p><button type="button" onClick={() => setSaved(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0b625b]"><Save className="h-3.5 w-3.5" /> Enregistrer les préférences</button></div>
      </section>
    </div>
  );
}