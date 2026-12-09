import { useCallback, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { isAuthenticated } from "../auth";
import { saveTokenPair, signInWithPassword } from "../api";
import { migrateSavedPublications } from "../data/publications";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const destination = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? "/dashboard";

  const completeSignIn = useCallback(async (tokens: { access: string; refresh: string }) => {
    await migrateSavedPublications(tokens.access);
    saveTokenPair(tokens);
    navigate(destination, { replace: true });
  }, [destination, navigate]);

  if (isAuthenticated()) return <Navigate to={destination} replace />;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Saisissez votre adresse e-mail et votre mot de passe.");
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      await completeSignIn(await signInWithPassword(email.trim(), password));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "La connexion a échoué.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page grid min-h-screen bg-white lg:grid-cols-[1.05fr_0.95fr]">
      <section className="login-showcase relative hidden overflow-hidden bg-[#071326] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div aria-hidden="true" className="login-orbit login-orbit--outer pointer-events-none absolute -right-36 -top-32 h-[540px] w-[540px] rounded-full border border-emerald-300/10" />
        <div aria-hidden="true" className="login-orbit login-orbit--inner pointer-events-none absolute -right-14 -top-10 h-[360px] w-[360px] rounded-full border border-emerald-300/10" />
        <Link to="/" className="relative flex w-fit items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#10d4a4] to-[#1473e6] text-sm font-black">SD</span>
          <span className="text-lg font-extrabold">SciCom <span className="text-[#10d4a4]">Digital</span></span>
        </Link>
        <div className="login-showcase-copy relative max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-medium text-emerald-200"><ShieldCheck className="h-4 w-4" /> Votre espace de communication</span>
          <h1 className="mt-6 text-4xl font-bold leading-tight xl:text-5xl">La science mérite une communication claire.</h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300">Retrouvez vos annonces, campagnes, contenus scientifiques et publications sociales dans un espace unique.</p>
        </div>
        <p className="relative text-xs text-slate-500">Science · Communication · Innovation</p>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-14 xl:px-20">
        <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#0f766e]"><ArrowLeft className="h-4 w-4" /> Retour à l'accueil</Link>
        <div className="login-form-panel mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-8 lg:hidden"><span className="text-xl font-extrabold text-slate-900">SciCom <span className="text-[#0f766e]">Digital</span></span></div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">Espace de gestion</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Heureux de vous revoir</h2>
          <p className="mt-2 text-sm text-slate-500">Connectez-vous pour accéder au tableau de bord.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-slate-800">Adresse e-mail</label>
              <div className="relative"><Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input id="login-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nom@organisation.fr" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white" /></div>
            </div>
            <div>
              <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-slate-800">Mot de passe</label>
              <div className="relative"><LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Votre mot de passe" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-12 text-sm outline-none transition focus:border-emerald-500 focus:bg-white" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"} aria-pressed={showPassword} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>
            </div>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#0b625b] disabled:cursor-wait disabled:opacity-60">{isSubmitting ? "Connexion..." : "Se connecter"} <ArrowRight className="h-4 w-4" /></button>
          </form>

        </div>
        <p className="py-2 text-center text-xs text-slate-400">© 2026 SciCom Digital</p>
      </section>
    </main>
  );
}
