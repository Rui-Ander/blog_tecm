import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Configurações — mindblog" },
      { name: "description", content: "Ajuste seus dados de perfil." },
      { property: "og:title", content: "Configurações — mindblog" },
      { property: "og:description", content: "Ajuste seus dados de perfil." },
    ],
  }),
  component: Settings,
});

function Settings() {
  const { user, loading, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState<string | undefined>(undefined);
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setBio(user.bio ?? "");
      setAvatar(user.avatar);
    }
  }, [user]);

  if (!user) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        name,
        email,
        bio,
        avatar,
        ...(password ? { password } : {}),
      });
      setPassword("");
      toast.success("Perfil atualizado!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  function onAvatar(f: File) {
    const r = new FileReader();
    r.onload = () => setAvatar(r.result as string);
    r.readAsDataURL(f);
  }

  return (
    <SiteLayout>
      <div className="container-page max-w-2xl py-14">
        <h1 className="text-3xl font-bold">Configurações do Perfil</h1>
        <p className="mt-1 text-sm text-muted-foreground">Atualize suas informações pessoais.</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-6 rounded-2xl border border-border bg-card p-8">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border border-border">
              {avatar && <AvatarImage src={avatar} alt={name} />}
              <AvatarFallback className="bg-secondary">
                {name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <label className="cursor-pointer rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs hover:bg-secondary">
              Trocar foto
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onAvatar(f);
                }}
              />
            </label>
            {avatar && (
              <button
                type="button"
                onClick={() => setAvatar(undefined)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Remover
              </button>
            )}
          </div>

          <div>
            <Label htmlFor="name">Nome</Label>
            <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" />
          </div>
          <div>
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} className="mt-1" rows={3} />
          </div>
          <div>
            <Label htmlFor="password">Nova senha</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1"
              placeholder="Deixe em branco para manter"
            />
          </div>

          <div className="flex flex-wrap justify-between gap-2 border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                logout();
                navigate({ to: "/" });
              }}
            >
              Sair da conta
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Salvando…" : "Salvar alterações"}
            </Button>
          </div>
        </form>
      </div>
    </SiteLayout>
  );
}
