"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Globe, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: authError } = await createClient().auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (authError) {
      setError("Algo deu errado. Tenta novamente.");
      setLoading(false);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary-light mb-4">
            <Globe className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-2xl font-extrabold text-foreground">Criar Conta</h1>
          <p className="mt-1 text-sm text-muted">
            É grátis e rápido. Vamos nessa?
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-sm font-semibold text-foreground">Como você se chama?</Label>
            <Input
              id="name"
              type="text"
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1.5 h-12 text-base bg-surface border-border"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1.5 h-12 text-base bg-surface border-border"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-sm font-semibold text-foreground">Crie uma senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1.5 h-12 text-base bg-surface border-border"
            />
          </div>

          {error && (
            <p className="text-sm text-danger">{error}</p>
          )}

          <Button type="submit" disabled={loading} className="w-full h-12 text-base font-bold bg-primary hover:bg-primary-hover">
            {loading ? "Criando..." : "Criar Minha Conta"}
            {!loading && <ArrowRight className="h-4 w-4 ml-2" />}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Já tem uma conta?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
