import { createFileRoute, Link, useNavigate, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ArticleForm, parseTags } from "@/components/ArticleForm";
import { getArticle, updateArticle, type Article } from "@/lib/articles";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/articles/$id/edit")({
  component: EditArticle,
});

function EditArticle() {
  const { id } = Route.useParams();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null | undefined>(undefined);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  useEffect(() => {
    const a = getArticle(id);
    setArticle(a ?? null);
  }, [id]);

  if (!user || article === undefined) {
    return (
      <SiteLayout>
        <div className="container-page py-20 text-sm text-muted-foreground">Carregando…</div>
      </SiteLayout>
    );
  }

  if (article === null) throw notFound();

  if (article.authorId !== user.id) {
    return (
      <SiteLayout>
        <div className="container-page py-20 text-center">
          <h1 className="text-2xl font-bold">Sem permissão</h1>
          <p className="mt-2 text-sm text-muted-foreground">Você só pode editar artigos que criou.</p>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="container-page py-14">
        <Link to="/articles/$id" params={{ id: article.id }} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Voltar ao artigo
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Editar artigo</h1>

        <div className="mt-8">
          <ArticleForm
            initial={article}
            submitLabel="Salvar alterações"
            onSubmit={async (v) => {
              updateArticle(article.id, {
                title: v.title,
                summary: v.summary,
                content: v.content,
                tags: parseTags(v.tags),
                banner: v.banner,
              });
              toast.success("Artigo atualizado!");
              navigate({ to: "/articles/$id", params: { id: article.id } });
            }}
            onCancel={() => navigate({ to: "/articles/$id", params: { id: article.id } })}
          />
        </div>
      </div>
    </SiteLayout>
  );
}
