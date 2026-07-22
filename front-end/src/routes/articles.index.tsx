import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ArticleCard } from "@/components/ArticleCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { listArticles, type Article } from "@/lib/articles";
import { LayoutGrid, List, PenSquare, Search } from "lucide-react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/articles/")({
  head: () => ({
    meta: [
      { title: "Todos os artigos — mindblog" },
      {
        name: "description",
        content: "Explore todos os artigos publicados na mindblog sobre tecnologia e design.",
      },
      { property: "og:title", content: "Todos os artigos — mindblog" },
      {
        property: "og:description",
        content: "Explore todos os artigos publicados na mindblog sobre tecnologia e design.",
      },
    ],
  }),
  component: ArticlesList,
});

function ArticlesList() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [view, setView] = useState<"card" | "list">("card");
  const { user } = useAuth();

  useEffect(() => {
    setArticles(listArticles());
  }, []);

  const tags = useMemo(
    () => Array.from(new Set(articles.flatMap((a) => a.tags))).sort(),
    [articles],
  );

  const filtered = articles.filter((a) => {
    const matchTag = !tag || a.tags.includes(tag);
    const q = query.toLowerCase();
    const matchQuery =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.authorName.toLowerCase().includes(q);
    return matchTag && matchQuery;
  });

  return (
    <SiteLayout>
      <section className="container-page pt-14 pb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">Todos os artigos</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "artigo" : "artigos"}
              {tag && ` em ${tag}`}
            </p>
          </div>
          {user && (
            <Button asChild>
              <Link to="/articles/new">
                <PenSquare className="mr-2 h-4 w-4" /> Novo artigo
              </Link>
            </Button>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por título, resumo ou autor…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-1 rounded-md border border-border p-1">
            <Button
              variant={view === "card" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setView("card")}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setView("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => setTag(null)}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              !tag
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
            }`}
          >
            Todos
          </button>
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                tag === t
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="container-page pb-16">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
            Nenhum artigo encontrado.
          </div>
        ) : view === "card" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((a) => (
              <ArticleCard key={a.id} article={a} layout="list" />
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
