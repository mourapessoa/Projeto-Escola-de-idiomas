import { Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            <span className="text-sm font-bold text-foreground">Escola de Idiomas Nações</span>
          </div>
          <p className="text-xs text-muted">
            © 2026 Escola de Idiomas Nações. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
