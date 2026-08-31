"use client";

import Link from "next/link";
import { useAuth } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Globe, Menu, LogOut, LayoutDashboard, BookOpen, User } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-6xl mx-auto px-4 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Globe className="h-6 w-6 text-primary" />
          <span className="text-xl font-extrabold text-foreground">Nações</span>
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="text-base font-semibold">
                  <LayoutDashboard className="h-5 w-5 mr-1.5" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/vocabulario">
                <Button variant="ghost" size="sm" className="text-base font-semibold">
                  <BookOpen className="h-5 w-5 mr-1.5" />
                  Vocabulário
                </Button>
              </Link>
              <Link href="/perfil">
                <Button variant="ghost" size="sm" className="text-base font-semibold">
                  <User className="h-5 w-5 mr-1.5" />
                  Perfil
                </Button>
              </Link>
              <div className="w-px h-6 bg-border mx-1" />
              <Button variant="ghost" size="sm" onClick={signOut} className="text-base font-semibold text-muted">
                <LogOut className="h-5 w-5 mr-1.5" />
                Sair
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-base font-semibold">
                  Entrar
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="text-base font-bold bg-primary hover:bg-primary-hover">
                  Criar Conta Grátis
                </Button>
              </Link>
            </>
          )}
        </nav>

        {/* Mobile */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="h-11 w-11" />}>
              <Menu className="h-5 w-5" />
              <span className="sr-only">Abrir menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-surface border-border">
              <nav className="flex flex-col gap-1 mt-8">
                {user ? (
                  <>
                    <Link href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-base font-semibold text-foreground hover:bg-surface-hover transition-colors">
                      <LayoutDashboard className="h-5 w-5" />
                      Dashboard
                    </Link>
                    <Link href="/vocabulario" onClick={() => setOpen(false)} className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-base font-semibold text-foreground hover:bg-surface-hover transition-colors">
                      <BookOpen className="h-5 w-5" />
                      Vocabulário
                    </Link>
                    <Link href="/perfil" onClick={() => setOpen(false)} className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-base font-semibold text-foreground hover:bg-surface-hover transition-colors">
                      <User className="h-5 w-5" />
                      Perfil
                    </Link>
                    <div className="h-px bg-border my-2" />
                    <button onClick={() => { signOut(); setOpen(false); }} className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-base font-semibold text-muted hover:bg-surface-hover transition-colors">
                      <LogOut className="h-5 w-5" />
                      Sair
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setOpen(false)}>
                      <Button variant="outline" className="w-full h-12 text-base font-bold border-border">
                        Entrar
                      </Button>
                    </Link>
                    <Link href="/signup" onClick={() => setOpen(false)}>
                      <Button className="w-full h-12 text-base font-bold bg-primary hover:bg-primary-hover">
                        Criar Conta Grátis
                      </Button>
                    </Link>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
