import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/70">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <div className="flex items-center gap-2 font-mono text-sm">
          <span className="text-primary">&lt;/&gt;</span>
          <span>mindblog</span>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link to="/">Home</Link>
          <Link to="/articles">Artigos</Link>
          <Link to="/login">Entrar</Link>
          <Link to="/register">Cadastrar</Link>
        </nav>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} mindblog · Feito para o case Mind Group
        </p>
      </div>
    </footer>
  );
}
