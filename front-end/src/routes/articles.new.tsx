import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ArticleForm, parseTags } from "@/components/ArticleForm";
import { createArticle } from "@/lib/articles";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/articles/new")({
  component: NewArticle,
});

function NewArticle() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  if (!user) return null;

  return (
    <SiteLayout>
      <div className="container-page py-14">
        <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Voltar
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Criar novo artigo</h1>
        <p className="mt-1 text-sm text-muted-foreground">Compartilhe uma ideia com a comunidade.</p>

        <div className="mt-8">
          <ArticleForm
            submitLabel="Publicar artigo"
            onSubmit={async (v) => {
              const a = createArticle({
                title: v.title,
                summary: v.summary,
                content: v.content,
                tags: parseTags(v.tags),
                banner: v.banner,
                authorId: user.id,
                authorName: user.name,
              });
              toast.success("Artigo publicado!");
              navigate({ to: "/articles/$id", params: { id: a.id } });
            }}
            onCancel={() => navigate({ to: "/dashboard" })}
          />
        </div>
      </div>
    </SiteLayout>
  );
}
