"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/users", label: "Usuários", icon: "🔑" },
  { href: "/admin/students", label: "Alunos", icon: "👥" },
  { href: "/admin/lessons", label: "Lições", icon: "📖" },
  { href: "/admin/lessons/new", label: "Nova Lição", icon: "➕" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-surface border-r border-border min-h-screen p-4">
      <div className="mb-8">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-2xl">🌍</span>
          <span className="text-lg font-bold text-foreground">
            Nações
          </span>
        </Link>
        <p className="text-xs text-muted mt-1">Painel Administrativo</p>
      </div>

      <nav className="space-y-1">
        {links.map((link) => {
          const isActive =
            link.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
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
    </aside>
  );
}
