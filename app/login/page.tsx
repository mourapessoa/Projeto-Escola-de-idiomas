"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Globe, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: authError } = await createClient().auth.signInWithPassword({ email, password });
    if (authError) {
      setError("Email ou senha incorretos. Tenta de novo.");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-primary-light mb-4">
            <Globe className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">Entrar</h1>
          <p className="mt-2 text-base text-muted">
            Bem-vindo de volta! Vamos continuar?
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="email" className="text-base font-semibold text-foreground">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-2 h-14 text-lg bg-surface border-border"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-base font-semibold text-foreground">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="Sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-2 h-14 text-lg bg-surface border-border"
            />
          </div>

          {error && (
            <p className="text-base text-danger">{error}</p>
          )}

          <Button type="submit" disabled={loading} className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary-hover">
            {loading ? "Entrando..." : "Entrar"}
            {!loading && <ArrowRight className="h-5 w-5 ml-2" />}
          </Button>
        </form>

        <p className="mt-8 text-center text-base text-muted">
          Ainda não tem conta?{" "}
          <Link href="/signup" className="font-bold text-primary hover:underline">
            Cria uma agora
          </Link>
        </p>
      </div>
    </div>
  );
}
