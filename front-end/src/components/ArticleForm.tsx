import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState, type FormEvent } from "react";
import type { Article } from "@/lib/articles";
import { Thumb } from "./Thumb";
import { Upload, X } from "lucide-react";

export type ArticleFormValues = {
  title: string;
  summary: string;
  content: string;
  tags: string;
  banner?: string;
};

export function ArticleForm({
  initial,
  onSubmit,
  submitLabel = "Publicar",
  onCancel,
}: {
  initial?: Partial<Article>;
  onSubmit: (v: ArticleFormValues) => Promise<void> | void;
  submitLabel?: string;
  onCancel?: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [tags, setTags] = useState((initial?.tags ?? []).join(", "));
  const [banner, setBanner] = useState<string | undefined>(initial?.banner);
  const [loading, setLoading] = useState(false);

  async function handleFile(f: File) {
    const reader = new FileReader();
    reader.onload = () => setBanner(reader.result as string);
    reader.readAsDataURL(f);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ title, summary, content, tags, banner });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <div>
          <Label htmlFor="title">Título</Label>
          <Input
            id="title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 text-lg"
            placeholder="Um título que provoca curiosidade"
          />
        </div>
        <div>
          <Label htmlFor="summary">Resumo</Label>
          <Textarea
            id="summary"
            required
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="mt-1"
            rows={2}
            placeholder="Um parágrafo que resume o artigo"
          />
        </div>
        <div>
          <Label htmlFor="content">Conteúdo</Label>
          <Textarea
            id="content"
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mt-1 font-mono text-sm"
            rows={18}
            placeholder={`Escreva seu artigo…\n\n## Subtítulo\n\nParágrafo.\n\n- item\n- item`}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Dica: use <code className="rounded bg-secondary px-1">## Título</code>,{" "}
            <code className="rounded bg-secondary px-1">- item</code>,{" "}
            <code className="rounded bg-secondary px-1">&gt; citação</code>.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <Label>Banner</Label>
          <div className="mt-1 aspect-[16/10] overflow-hidden rounded-lg border border-border">
            <Thumb banner={banner} title={title || "Preview"} />
          </div>
          <div className="mt-2 flex gap-2">
            <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs hover:bg-secondary">
              <Upload className="h-4 w-4" />
              {banner ? "Trocar imagem" : "Enviar imagem"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />
            </label>
            {banner && (
              <Button type="button" variant="outline" size="icon" onClick={() => setBanner(undefined)}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="tags">Tags</Label>
          <Input
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="mt-1"
            placeholder="IA, Tecnologia, Frontend"
          />
          <p className="mt-1 text-xs text-muted-foreground">Separe por vírgulas.</p>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <Button type="submit" disabled={loading}>
            {loading ? "Salvando…" : submitLabel}
          </Button>
          {onCancel && (
            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancelar
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}

export function parseTags(input: string): string[] {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}
