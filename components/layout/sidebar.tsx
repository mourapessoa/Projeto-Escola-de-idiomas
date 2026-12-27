"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Sun, Moon, Monitor } from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/users", label: "Usuários", icon: "🔑" },
  { href: "/admin/students", label: "Alunos", icon: "👥" },
  { href: "/admin/lessons", label: "Lições", icon: "📖" },
  { href: "/admin/lessons/new", label: "Nova Lição", icon: "➕" },
  { href: "/admin/assign-lessons", label: "Atribuir Lições", icon: "🎯" },
];

type Theme = "light" | "dark" | "system";

function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  return (localStorage.getItem("theme") as Theme) || "dark";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");

  if (theme === "system") {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.add(prefersDark ? "dark" : "light");
  } else {
    root.classList.add(theme);
  }
}

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = getStoredTheme();
    // Sincroniza com o localStorage só depois da montagem para evitar mismatch de hidratação
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(stored);
    applyTheme(stored);
  }, []);

  function cycleTheme() {
    const next: Theme = theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    applyTheme(next);
  }

  const themeIcon = theme === "dark" ? <Moon className="h-5 w-5" /> : theme === "light" ? <Sun className="h-5 w-5" /> : <Monitor className="h-5 w-5" />;
  const themeLabel = theme === "dark" ? "Escuro" : theme === "light" ? "Claro" : "Sistema";

  return (
    <aside className="w-64 bg-surface border-r border-border min-h-screen p-4 flex flex-col">
      <div className="mb-8">
        <Link href="/admin" className="flex items-center gap-2" onClick={onNavigate}>
          <span className="text-2xl">🌍</span>
          <span className="text-lg font-bold text-foreground">
            Nações
          </span>
        </Link>
        <p className="text-xs text-muted mt-1">Painel Administrativo</p>
      </div>

      <nav className="space-y-1 flex-1">
        {links.map((link) => {
          const isActive =
            link.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-light text-primary"
                  : "text-muted hover:bg-surface-hover hover:text-foreground"
              )}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <button
        onClick={cycleTheme}
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted hover:bg-surface-hover hover:text-foreground transition-colors w-full"
      >
        {themeIcon}
        Tema: {themeLabel}
      </button>
    </aside>
  );
}
