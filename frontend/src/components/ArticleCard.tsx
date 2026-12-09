import { Calendar, MessageCircle } from "lucide-react";
import type { Article } from "../data/images";

interface ArticleCardProps extends Article {
  date?: string;
  category?: string;
  views?: string;
  featured?: boolean;
}

export default function ArticleCard({
  title,
  desc,
  image,
  date = "25 Août 2025",
  category = "Actualité",
  views = "1.2K",
  featured = false,
}: ArticleCardProps) {
  if (featured) {
    return (
      <article className="group flex flex-col gap-5 sm:flex-row sm:items-center">
        {/* Image principale à gauche */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl border border-white/15 sm:w-52">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>

        {/* Contenu à droite */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-[#1473e6] px-3 py-0.5 text-[11px] font-semibold text-white">
              {category}
            </span>
            <h3 className="mt-2.5 text-lg font-bold leading-snug text-white transition group-hover:text-[#10d4a4]">
              {title}
            </h3>
            {desc && (
              <p className="mt-1 line-clamp-1 text-xs text-slate-300">
                {desc}
              </p>
            )}
          </div>

          <div className="mt-4 flex items-center gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {date}
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="h-3.5 w-3.5 text-slate-400" />
              {views}
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-white/5">
      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-xs font-semibold text-white transition group-hover:text-[#10d4a4]">
          {title}
        </h4>
        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
          <Calendar className="h-3 w-3" />
          <span>{date}</span>
        </div>
      </div>
    </article>
  );
}
