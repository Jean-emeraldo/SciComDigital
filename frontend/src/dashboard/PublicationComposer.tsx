import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, CalendarDays, Camera, Check, ImagePlus, Megaphone, Newspaper, Share2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { sectionConfigs, type SectionKey } from "./dashboardData";
import { createPublicPublication, type PublicationKind } from "../data/publications";

const channelOptions = [
  { label: "LinkedIn", icon: BriefcaseBusiness, color: "text-[#0a66c2]" },
  { label: "Instagram", icon: Camera, color: "text-[#c13584]" },
  { label: "Facebook", icon: Share2, color: "text-[#1877f2]" },
];

export default function PublicationComposer({ section }: { section: SectionKey }) {
  const config = sectionConfigs[section];
  const [step, setStep] = useState<1 | 2>(1);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [channels, setChannels] = useState<string[]>(section === "reseaux-sociaux" ? ["LinkedIn"] : []);
  const [publishDate, setPublishDate] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageName, setImageName] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isScheduled, setIsScheduled] = useState(false);
  const scheduledFor = publishDate ? new Date(publishDate) : null;

  const toggleChannel = (channel: string) => {
    setChannels((current) => current.includes(channel) ? current.filter((item) => item !== channel) : [...current, channel]);
  };

  const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choisissez un fichier image valide.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("L'image ne peut pas dépasser 5 Mo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
        setImageFile(file);
        setImageName(file.name);
        setError("");
      }
    };
    reader.onerror = () => setError("Impossible de lire cette image. Réessayez avec un autre fichier.");
    reader.readAsDataURL(file);
  };

  const continueToPreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (section === "reseaux-sociaux" && channels.length === 0) {
      setError("Sélectionnez au moins un réseau pour continuer.");
      return;
    }
    setError("");
    setStep(2);
  };

  const savePublication = async () => {
    if (isSaving) return;
    const kinds: Record<SectionKey, PublicationKind> = {
      annonces: "Annonce",
      campagnes: "Campagne",
      traitements: "Traitement scientifique",
      "reseaux-sociaux": "Réseaux sociaux",
    };
    setIsSaving(true);
    try {
      const created = await createPublicPublication({
        title: title.trim() || config.action,
        description: content,
        kind: kinds[section],
        channel: channels.length ? channels.join(" · ") : "SciCom Digital",
        image_url: image.startsWith("https://") || image.startsWith("http://") ? image : "",
        published_at: publishDate ? new Date(publishDate).toISOString() : undefined,
      }, imageFile);
      setIsScheduled(created.is_scheduled ?? false);
      setSaved(true);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? `Impossible d'enregistrer ce contenu : ${caught.message}` : "Impossible d'enregistrer ce contenu.");
    } finally {
      setIsSaving(false);
    }
  };

  const PreviewIcon = section === "annonces" ? Newspaper : section === "campagnes" ? Megaphone : Share2;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link to={`/dashboard/${section}`} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#0f766e]">
        <ArrowLeft className="h-4 w-4" /> Retour à {config.title.toLowerCase()}
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">Espace de création</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{config.action}</h1>
          <p className="mt-2 text-sm text-slate-500">Composez votre contenu et vérifiez son aperçu avant de le confirmer.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className={`flex h-8 w-8 items-center justify-center rounded-full ${step === 1 ? "bg-[#0f766e] text-white" : "bg-emerald-100 text-emerald-700"}`}>{step === 1 ? "1" : <Check className="h-4 w-4" />}</span>
          <span className={step === 1 ? "text-slate-800" : "text-slate-400"}>Rédaction</span>
          <span className="mx-1 h-px w-8 bg-slate-200" />
          <span className={`flex h-8 w-8 items-center justify-center rounded-full ${step === 2 ? "bg-[#0f766e] text-white" : "bg-slate-100 text-slate-400"}`}>2</span>
          <span className={step === 2 ? "text-slate-800" : "text-slate-400"}>Aperçu</span>
        </div>
      </div>

      {saved ? (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7 sm:p-10">
          <div className="mx-auto max-w-xl text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><Check className="h-7 w-7" /></span>
            <h2 className="mt-5 text-2xl font-bold text-slate-900">Votre contenu est prêt</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{isScheduled ? <>« {title || config.publicationNoun} » est programmé pour le {scheduledFor?.toLocaleString("fr-FR")} et apparaîtra dans les publications publiques à cette date.</> : <>« {title || config.publicationNoun} » est publié dans la rubrique {config.title.toLowerCase()} et apparaît dans les publications publiques.</>} La diffusion automatique sur les réseaux sociaux doit être configurée séparément.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => { setSaved(false); setStep(2); }} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Modifier le contenu</button>
              <Link to={`/dashboard/${section}`} className="rounded-xl bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0b625b]">Retour à {config.title.toLowerCase()}</Link>
            </div>
          </div>
        </section>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          {step === 1 ? (
            <form onSubmit={continueToPreview} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div>
                <label htmlFor="publication-title" className="mb-2 block text-sm font-semibold text-slate-800">Titre <span className="text-slate-400">(facultatif)</span></label>
                <input id="publication-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={100} placeholder={`Donnez un titre à votre ${config.publicationNoun}...`} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:bg-white" />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between"><label htmlFor="publication-content" className="text-sm font-semibold text-slate-800">Votre message</label><span className="text-xs text-slate-400">{content.length}/2 200</span></div>
                <textarea id="publication-content" required value={content} onChange={(event) => setContent(event.target.value.slice(0, 2200))} rows={7} placeholder="Partagez une actualité, une idée ou une découverte avec votre communauté..." className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-emerald-500 focus:bg-white" />
                <button type="button" onClick={() => setContent((current) => current || "Découvrez les dernières actualités de notre communauté scientifique. Ensemble, faisons avancer la connaissance et partageons les idées qui transforment notre avenir. #Science #Innovation")} className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f766e] hover:underline"><Sparkles className="h-3.5 w-3.5" /> Suggérer un texte</button>
              </div>

              <div>
                <span className="mb-2 block text-sm font-semibold text-slate-800">Réseaux de diffusion</span>
                <div className="grid gap-2 sm:grid-cols-3">
                  {channelOptions.map(({ label, icon: Icon, color }) => {
                    const selected = channels.includes(label);
                    return <button key={label} type="button" onClick={() => toggleChannel(label)} aria-pressed={selected} className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition ${selected ? "border-emerald-400 bg-emerald-50 text-slate-900" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}><Icon className={`h-4 w-4 ${color}`} />{label}{selected && <Check className="ml-auto h-4 w-4 text-emerald-600" />}</button>;
                  })}
                </div>
                {section !== "reseaux-sociaux" && <p className="mt-2 text-xs text-slate-400">Optionnel : choisissez les canaux où adapter ce contenu.</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="publish-date" className="mb-2 block text-sm font-semibold text-slate-800">Date de diffusion</label>
                  <div className="relative"><CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input id="publish-date" type="datetime-local" value={publishDate} onChange={(event) => setPublishDate(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:bg-white" /></div>
                </div>
                <div>
                  <span className="mb-2 block text-sm font-semibold text-slate-800">Visuel</span>
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-3 text-sm text-slate-600 transition hover:border-emerald-400 hover:bg-emerald-50/50"><ImagePlus className="h-4 w-4 text-[#0f766e]" /><span className="max-w-[180px] truncate">{imageName || "Ajouter une image"}</span><input type="file" accept="image/*" onChange={handleImage} className="sr-only" /></label>
                </div>
              </div>

              {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <div className="flex justify-end border-t border-slate-100 pt-5"><button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#0b625b]">Vérifier l'aperçu <ArrowRight className="h-4 w-4" /></button></div>
            </form>
          ) : (
            <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-[#0f766e]">Étape 2 · Validation</p><h2 className="mt-1 text-xl font-bold text-slate-900">Vérifiez votre publication</h2></div><button type="button" onClick={() => setStep(1)} className="text-sm font-semibold text-[#0f766e] hover:underline">Modifier</button></div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-3 flex items-center gap-2 text-xs text-slate-500"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#082b35] text-white"><PreviewIcon className="h-4 w-4" /></span><span><strong className="block text-slate-800">SciCom Digital</strong>{channels.length ? channels.join(" · ") : config.title}</span></div>
                {title && <h3 className="mb-2 text-sm font-bold text-slate-900">{title}</h3>}
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700">{content}</p>
                {image && <img src={image} alt="Aperçu de votre visuel" className="mt-4 max-h-64 w-full rounded-lg object-cover" />}
                <div className="mt-4 flex items-center gap-4 border-t border-slate-200 pt-3 text-xs text-slate-400"><span>♡ J'aime</span><span>◯ Commenter</span><span>↗ Partager</span></div>
              </div>
              <div className="rounded-xl bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">Ceci est un aperçu. La diffusion automatique nécessite la connexion de vos comptes et d'un service de publication.</div>
              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-5">
                <button type="button" onClick={() => setStep(1)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Retour à la rédaction</button>
                <button type="button" onClick={savePublication} disabled={isSaving} className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b625b] disabled:cursor-wait disabled:opacity-60"><Check className="h-4 w-4" /> {isSaving ? "Enregistrement..." : "Confirmer le contenu"}</button>
              </div>
            </section>
          )}

          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[#0f766e]" /><h2 className="text-sm font-bold text-slate-900">Conseils de publication</h2></div>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-500">
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />Privilégiez un message clair, accessible et adapté à votre audience.</li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />Relisez le texte et vérifiez les informations avant validation.</li>
              <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />Un visuel optimisé aide à capter l'attention.</li>
            </ul>
            {step === 1 && <div className="mt-5 rounded-xl bg-[#f0fdfa] p-4"><p className="text-xs font-semibold text-[#0f766e]">Astuce SciCom</p><p className="mt-1.5 text-xs leading-relaxed text-slate-600">Ajoutez une invitation à réagir pour encourager la conversation.</p></div>}
            {publishDate && <p className="mt-4 text-xs text-slate-500">Prévu pour : <span className="font-medium text-slate-700">{new Date(publishDate).toLocaleString("fr-FR")}</span></p>}
          </aside>
        </div>
      )}
    </div>
  );
}
