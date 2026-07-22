import { Link } from "@tanstack/react-router";
import type { Article } from "@/lib/articles";
import { Thumb } from "./Thumb";

function fmt(d: string) {
  return new Date(d).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function ArticleCard({ article, layout = "card" }: { article: Article; layout?: "card" | "list" }) {
  if (layout === "list") {
    return (
      <Link
        to="/articles/$id"
        params={{ id: article.id }}
        className="group flex flex-col gap-4 rounded-xl border border-border/70 bg-card p-4 transition hover:border-primary/50 md:flex-row"
      >
        <div className="h-40 w-full shrink-0 overflow-hidden rounded-lg md:h-32 md:w-48">
          <Thumb banner={article.banner} title={article.title} />
        </div>
        <div className="flex flex-1 flex-col">
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            {article.tags.slice(0, 3).map((t) => (
              <span key={t} className="rounded-full bg-secondary px-2 py-0.5">{t}</span>
            ))}
          </div>
          <h3 className="mt-2 text-lg font-semibold group-hover:text-primary">
            {article.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {article.summary}
          </p>
          <div className="mt-auto pt-3 text-xs text-muted-foreground">
            {article.authorName} · {fmt(article.createdAt)}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/articles/$id"
      params={{ id: article.id }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/70 bg-card transition hover:border-primary/50"
    >
      <div className="aspect-[16/10] w-full overflow-hidden">
        <Thumb banner={article.banner} title={article.title} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {article.tags.slice(0, 2).map((t) => (
            <span key={t} className="rounded-full bg-secondary px-2 py-0.5">{t}</span>
          ))}
        </div>
        <h3 className="mt-2 line-clamp-2 text-base font-semibold group-hover:text-primary">
          {article.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {article.summary}
        </p>
        <div className="mt-auto pt-3 text-xs text-muted-foreground">
          {article.authorName} · {fmt(article.createdAt)}
        </div>
      </div>
    </Link>
  );
}
