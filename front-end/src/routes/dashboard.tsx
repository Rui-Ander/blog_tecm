import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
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
import { deleteArticle, listByAuthor, type Article } from "@/lib/articles";
import { useAuth } from "@/lib/auth";
import { Eye, FileText, PenSquare, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — mindblog" },
      { name: "description", content: "Gerencie seus artigos publicados." },
      { property: "og:title", content: "Dashboard — mindblog" },
      { property: "og:description", content: "Gerencie seus artigos publicados." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<Article[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  useEffect(() => {
    if (user) setItems(listByAuthor(user.id));
  }, [user, tick]);

  if (!user) return null;

  const totalTags = new Set(items.flatMap((i) => i.tags)).size;

  return (
    <SiteLayout>
      <div className="container-page py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Olá, {user.name.split(" ")[0]} — aqui estão seus artigos.</p>
          </div>
          <Button asChild>
            <Link to="/articles/new">
              <Plus className="mr-2 h-4 w-4" /> Novo artigo
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Stat label="Artigos" value={items.length} icon={<FileText className="h-4 w-4" />} />
          <Stat label="Tags distintas" value={totalTags} icon={<PenSquare className="h-4 w-4" />} />
          <Stat
            label="Último post"
            value={items[0] ? new Date(items[0].createdAt).toLocaleDateString("pt-BR") : "—"}
            icon={<Eye className="h-4 w-4" />}
          />
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold">Seus artigos</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-border">
            {items.length === 0 ? (
              <div className="p-10 text-center text-sm text-muted-foreground">
                Você ainda não publicou nada.{" "}
                <Link to="/articles/new" className="text-primary hover:underline">
                  Criar o primeiro artigo →
                </Link>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-secondary/40 text-left text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Título</th>
                    <th className="hidden px-4 py-3 md:table-cell">Tags</th>
                    <th className="hidden px-4 py-3 md:table-cell">Publicado</th>
                    <th className="px-4 py-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((a) => (
                    <tr key={a.id} className="border-t border-border">
                      <td className="px-4 py-3">
                        <Link to="/articles/$id" params={{ id: a.id }} className="font-medium hover:text-primary">
                          {a.title}
                        </Link>
                        <div className="text-xs text-muted-foreground">{a.summary.slice(0, 80)}…</div>
                      </td>
                      <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                        {a.tags.slice(0, 2).join(", ")}
                      </td>
                      <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                        {new Date(a.createdAt).toLocaleDateString("pt-BR")}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <Button asChild variant="ghost" size="sm">
                            <Link to="/articles/$id" params={{ id: a.id }}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button asChild variant="ghost" size="sm">
                            <Link to="/articles/$id/edit" params={{ id: a.id }}>
                              <Pencil className="h-4 w-4" />
                            </Link>
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Excluir artigo?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  <strong>{a.title}</strong> será removido permanentemente.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => {
                                    deleteArticle(a.id);
                                    toast.success("Artigo excluído");
                                    setTick((t) => t + 1);
                                  }}
                                >
                                  Excluir
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function Stat({ label, value, icon }: { label: string; value: React.ReactNode; icon: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-xs uppercase text-muted-foreground">
        {icon} {label}
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
