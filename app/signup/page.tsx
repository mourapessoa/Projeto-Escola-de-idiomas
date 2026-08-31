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
  const [googleLoading, setGoogleLoading] = useState(false);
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

  async function handleGoogleSignup() {
    setGoogleLoading(true);
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
    if (error) {
      setError("Erro ao criar conta com Google. Tenta de novo.");
      setGoogleLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-primary-light mb-4">
            <Globe className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">Criar Conta</h1>
          <p className="mt-2 text-base text-muted">
            É grátis e rápido. Vamos nessa?
          </p>
        </div>

        {/* Google Signup Button */}
        <Button
          onClick={handleGoogleSignup}
          disabled={googleLoading}
          variant="outline"
          className="w-full h-14 text-base font-bold border-border hover:bg-surface-hover"
        >
          {googleLoading ? (
            "Criando conta..."
          ) : (
            <>
              <svg className="h-5 w-5 mr-3" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Criar Conta com Google
            </>
          )}
        </Button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-3 bg-background text-muted">ou preencha o formulário</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="name" className="text-base font-semibold text-foreground">Como você se chama?</Label>
            <Input
              id="name"
              type="text"
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-2 h-14 text-lg bg-surface border-border"
            />
          </div>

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
            <Label htmlFor="password" className="text-base font-semibold text-foreground">Crie uma senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-2 h-14 text-lg bg-surface border-border"
            />
          </div>

          {error && (
            <p className="text-base text-danger">{error}</p>
          )}

          <Button type="submit" disabled={loading} className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary-hover">
            {loading ? "Criando..." : "Criar Minha Conta"}
            {!loading && <ArrowRight className="h-5 w-5 ml-2" />}
          </Button>
        </form>

        <p className="mt-8 text-center text-base text-muted">
          Já tem uma conta?{" "}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
