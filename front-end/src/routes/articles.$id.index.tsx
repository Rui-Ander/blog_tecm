import { createFileRoute, Link, useNavigate, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Thumb } from "@/components/Thumb";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteArticle, getArticle, type Article } from "@/lib/articles";
import { useAuth } from "@/lib/auth";
import { ArrowLeft, CalendarDays, Pencil, Trash2, User } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/articles/$id/")({
  component: ArticleDetail,
});

function ArticleDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article, setArticle] = useState<Article | null | undefined>(undefined);

  useEffect(() => {
    const a = getArticle(id);
    setArticle(a ?? null);
  }, [id]);

  if (article === undefined) {
    return (
      <SiteLayout>
        <div className="container-page py-20 text-sm text-muted-foreground">Carregando…</div>
      </SiteLayout>
    );
  }

  if (article === null) {
    throw notFound();
  }

  const isOwner = user?.id === article.authorId;

  return (
    <SiteLayout>
      <article className="container-page max-w-3xl py-14">
        <Link to="/articles" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Todos os artigos
        </Link>

        <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
          {article.tags.map((t) => (
            <span key={t} className="rounded-full bg-secondary px-2 py-0.5">{t}</span>
          ))}
        </div>

        <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">
          {article.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-secondary text-[10px]"><User className="h-3 w-3" /></AvatarFallback>
            </Avatar>
            {article.authorName}
          </div>
          <div className="flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            {new Date(article.createdAt).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </div>
          {article.updatedAt !== article.createdAt && (
            <span className="text-xs">
              atualizado em {new Date(article.updatedAt).toLocaleDateString("pt-BR")}
            </span>
          )}
        </div>

        <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl">
          <Thumb banner={article.banner} title={article.title} />
        </div>

        <p className="mt-8 text-lg text-muted-foreground">{article.summary}</p>

        <div className="prose prose-invert mt-8 max-w-none">
          {article.content.split("\n").map((line, i) => {
            if (line.startsWith("## ")) {
              return <h2 key={i} className="mt-8 text-2xl font-semibold">{line.slice(3)}</h2>;
            }
            if (line.startsWith("> ")) {
              return (
                <blockquote key={i} className="mt-4 border-l-2 border-primary pl-4 italic text-muted-foreground">
                  {line.slice(2)}
                </blockquote>
              );
            }
            if (line.startsWith("- ")) {
              return <li key={i} className="ml-6 list-disc">{line.slice(2)}</li>;
            }
            if (!line.trim()) return <br key={i} />;
            return <p key={i} className="mt-4 leading-relaxed">{line}</p>;
          })}
        </div>

        {isOwner && (
          <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-6">
            <Button asChild variant="outline">
              <Link to="/articles/$id/edit" params={{ id: article.id }}>
                <Pencil className="mr-2 h-4 w-4" /> Editar
              </Link>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="mr-2 h-4 w-4" /> Excluir
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Excluir artigo?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Essa ação não pode ser desfeita. O artigo <strong>{article.title}</strong> será removido permanentemente.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      deleteArticle(article.id);
                      toast.success("Artigo excluído");
                      navigate({ to: "/articles" });
                    }}
                  >
                    Excluir
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}

        {!user && (
          <div className="mt-12 rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-sm text-muted-foreground">
              Cadastre-se para comentar, editar e ranquear o conteúdo.
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <Button asChild size="sm" variant="outline">
                <Link to="/login">Entrar</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/register">Cadastrar</Link>
              </Button>
            </div>
          </div>
        )}
      </article>
    </SiteLayout>
  );
}
