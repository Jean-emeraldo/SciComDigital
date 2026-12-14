import { useState, type FormEvent } from "react";
import { ArrowUp, Bot, FileText, Lightbulb, LoaderCircle, WandSparkles } from "lucide-react";
import { askAssistant } from "../data/publications";

const suggestions = [
  { icon: FileText, label: "Résumer un article scientifique" },
  { icon: Lightbulb, label: "Construire un plan de communication" },
  { icon: WandSparkles, label: "Améliorer mon texte" },
];

export default function AssistantIA() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const submitPrompt = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const request = prompt.trim();
    if (!request || isSending) return;
    setError("");
    setIsSending(true);
    setPrompt("");
    const history = messages.slice(-20);
    setMessages((current) => [...current, { role: "user", content: request }]);
    try {
      const { answer } = await askAssistant(request, history);
      setMessages((current) => [...current, { role: "assistant", content: answer }]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Impossible d'obtenir une réponse de l'assistant.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">Votre copilote éditorial</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Assistant IA</h1><p className="mt-2 text-sm text-slate-500">Préparez vos contenus scientifiques avec un espace de travail dédié.</p></div>
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#071326] to-[#0c554b] px-6 py-8 text-white sm:px-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#53e8c1]"><Bot className="h-6 w-6" /></div>
          <h2 className="mt-5 text-2xl font-bold">Bonjour, que souhaitez-vous préparer ?</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">Je vous guide pas à pas pour préparer une campagne, vulgariser un résultat ou améliorer un texte. Je ne consulte pas vos données : partagez uniquement les éléments nécessaires.</p>
        </div>
        <div className="p-5 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Commencer avec une idée</p>
          {!messages.length && <div className="mt-3 grid gap-3 sm:grid-cols-3">{suggestions.map(({ icon: Icon, label }) => <button key={label} type="button" onClick={() => setPrompt(label)} className="flex items-start gap-2 rounded-xl border border-slate-200 p-3 text-left text-xs font-medium leading-relaxed text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50/50"><Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />{label}</button>)}</div>}
          {messages.length > 0 && <div aria-live="polite" className="mt-6 max-h-[480px] space-y-4 overflow-y-auto rounded-2xl bg-slate-50 p-4 sm:p-5">{messages.map((message, index) => <div key={`${message.role}-${index}`} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>{message.role === "assistant" && <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-white"><Bot className="h-4 w-4" /></span>}<p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "user" ? "bg-[#0f766e] text-white" : "border border-slate-200 bg-white text-slate-700"}`}>{message.content}</p></div>)}{isSending && <div role="status" className="flex items-center gap-2 text-xs text-slate-500"><LoaderCircle className="h-4 w-4 animate-spin" />L'assistant prépare une réponse...</div>}</div>}
          <form onSubmit={submitPrompt} className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-3 focus-within:border-emerald-400">
            <label htmlFor="assistant-prompt" className="sr-only">Votre demande à l'assistant</label><textarea id="assistant-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={3} placeholder="Décrivez votre besoin, ajoutez du contexte ou collez un texte à retravailler..." className="w-full resize-none bg-transparent px-2 py-1 text-sm leading-relaxed outline-none placeholder:text-slate-400" />
            <div className="flex items-center justify-between border-t border-slate-200 px-2 pt-3"><span className="text-[11px] text-slate-400">Vérifiez les informations générées avant diffusion.</span><button type="submit" disabled={!prompt.trim() || isSending} aria-label="Envoyer la demande" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f766e] text-white transition hover:bg-[#0b625b] disabled:cursor-not-allowed disabled:opacity-40"><ArrowUp className="h-4 w-4" /></button></div>
          </form>
          {error && <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <p className="mt-4 text-center text-[11px] text-slate-400">Les réponses peuvent contenir des erreurs : vérifiez les informations scientifiques avant diffusion.</p>
        </div>
      </section>
    </div>
  );
}