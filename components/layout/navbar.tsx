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

  const navLinks = (
    <>
      <Link
        href="/"
        className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
        onClick={() => setOpen(false)}
      >
        Início
      </Link>
      {user && (
        <>
          <Link
            href="/dashboard"
            className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            href="/vocabulario"
            className="text-base font-semibold text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setOpen(false)}
          >
            Vocabulário
          </Link>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Globe className="h-7 w-7 text-primary" />
            <span className="text-2xl font-extrabold text-foreground">Nações</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">{navLinks}</nav>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="text-base font-semibold">
                    <LayoutDashboard className="h-4 w-4 mr-1" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/vocabulario">
                  <Button variant="ghost" size="sm" className="text-base font-semibold">
                    <BookOpen className="h-4 w-4 mr-1" />
                    Vocabulário
                  </Button>
                </Link>
                <Link href="/perfil">
                  <Button variant="ghost" size="sm" className="text-base font-semibold">
                    <User className="h-4 w-4 mr-1" />
                    Perfil
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={signOut} className="text-base font-semibold">
                  <LogOut className="h-4 w-4 mr-1" />
                  Sair
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="text-base font-semibold">
                    Entrar
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" className="text-base font-bold duolingo-btn">
                    Cadastrar
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger render={<Button variant="ghost" size="icon" className="h-11 w-11" />}>
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Abrir menu</span>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col gap-4 mt-8">
                  <Link
                    href="/"
                    className="text-lg font-bold text-foreground hover:text-primary transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    Início
                  </Link>
                  {user && (
                    <>
                      <Link
                        href="/dashboard"
                        className="text-lg font-bold text-foreground hover:text-primary transition-colors"
                        onClick={() => setOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <Link
                        href="/vocabulario"
                        className="text-lg font-bold text-foreground hover:text-primary transition-colors"
                        onClick={() => setOpen(false)}
                      >
                        Vocabulário
                      </Link>
                      <Link
                        href="/perfil"
                        className="text-lg font-bold text-foreground hover:text-primary transition-colors"
                        onClick={() => setOpen(false)}
                      >
                        Perfil
                      </Link>
                    </>
                  )}
                  <hr className="border-border" />
                  {user ? (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        signOut();
                        setOpen(false);
                      }}
                      className="justify-start text-lg font-bold"
                    >
                      <LogOut className="h-5 w-5 mr-2" />
                      Sair
                    </Button>
                  ) : (
                    <>
                      <Link href="/login" onClick={() => setOpen(false)}>
                        <Button variant="outline" className="w-full h-12 text-lg font-bold">
                          Entrar
                        </Button>
                      </Link>
                      <Link href="/signup" onClick={() => setOpen(false)}>
                        <Button className="w-full h-12 text-lg font-bold duolingo-btn">
                          Cadastrar
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
