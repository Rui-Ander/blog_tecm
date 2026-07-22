import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ArticleCard } from "@/components/ArticleCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listArticles, type Article } from "@/lib/articles";
import { ArrowRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "mindblog — Ideias, código e tecnologia" },
      {
        name: "description",
        content:
          "Descubra artigos sobre desenvolvimento, design e tecnologia. Publique os seus e faça parte da comunidade mindblog.",
      },
      { property: "og:title", content: "mindblog — Ideias, código e tecnologia" },
      {
        property: "og:description",
        content:
          "Descubra artigos sobre desenvolvimento, design e tecnologia. Publique os seus e faça parte da comunidade mindblog.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setArticles(listArticles());
  }, []);

  const featured = articles.slice(0, 1)[0];
  const recent = articles.slice(1, 5);
  const design = articles.filter((a) => a.tags.some((t) => /design|frontend|react/i.test(t))).slice(0, 3);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="container-page pt-16 pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/40 px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" />
            Novos artigos toda semana
          </div>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Explore o futuro da <span className="text-primary">tecnologia</span>
          </h1>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Um espaço para publicar, editar e descobrir artigos sobre desenvolvimento,
            design, IA e as ideias que estão moldando a próxima década.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/articles">
                Ver todos os artigos <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/register">Criar conta</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="container-page">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Artigo em destaque</h2>
              <p className="text-sm text-muted-foreground">A leitura da semana</p>
            </div>
          </div>
          <Link
            to="/articles/$id"
            params={{ id: featured.id }}
            className="group grid gap-6 overflow-hidden rounded-2xl border border-border/70 bg-card md:grid-cols-2"
          >
            <div className="aspect-[16/10] w-full overflow-hidden md:aspect-auto md:h-full">
              {featured.banner ? (
                <img src={featured.banner} alt={featured.title} className="h-full w-full object-cover" />
              ) : (
                <div className="thumb-placeholder h-full w-full text-4xl">Lorem<br />ipsum</div>
              )}
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                {featured.tags.map((t) => (
                  <span key={t} className="rounded-full bg-secondary px-2 py-0.5">{t}</span>
                ))}
              </div>
              <h3 className="mt-3 text-2xl font-bold group-hover:text-primary md:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground md:text-base">
                {featured.summary}
              </p>
              <div className="mt-6 text-sm text-muted-foreground">
                Por {featured.authorName} · {new Date(featured.createdAt).toLocaleDateString("pt-BR")}
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Recent design */}
      {design.length > 0 && (
        <section className="container-page mt-20">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Artigos em Design & Dev</h2>
              <p className="text-sm text-muted-foreground">Curadoria para builders</p>
            </div>
            <Link to="/articles" className="text-sm text-primary hover:underline">
              Ver todos →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {design.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* Recent list */}
      {recent.length > 0 && (
        <section className="container-page mt-20">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">Artigos recentes</h2>
            <p className="text-sm text-muted-foreground">O que saiu do forno</p>
          </div>
          <div className="grid gap-4">
            {recent.map((a) => (
              <ArticleCard key={a.id} article={a} layout="list" />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="container-page mt-24">
        <div className="rounded-2xl border border-border/70 bg-gradient-to-br from-secondary/50 to-card p-10 text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">Newsletter Semanal</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Receba os melhores artigos direto no seu email. Sem spam, cancele quando quiser.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setSubscribed(true);
            }}
            className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <Input
              type="email"
              required
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background"
            />
            <Button type="submit">Inscrever</Button>
          </form>
          {subscribed && (
            <p className="mt-3 text-xs text-primary">Pronto! Você está inscrito(a).</p>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
