import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import {
  BookOpen,
  TrendingUp,
  Trophy,
  MessageCircle,
  Star,
  Check,
  ArrowRight,
  Globe,
  Zap,
  Heart,
  Sparkles,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: BookOpen,
    title: "Lições que pegam leve",
    description:
      "Conteúdo direto ao ponto, com exemplos que você usa no dia a dia. Sem enrolação.",
  },
  {
    icon: TrendingUp,
    title: "Veja sua evolução",
    description:
      "Acompanhe quanto você já aprendeu e bata seus recordes toda semana.",
  },
  {
    icon: Trophy,
    title: "Do zero ao fluente",
    description:
      "Trilhas organizadas por nível. Você escolhe o ritmo, a gente cuida do caminho.",
  },
  {
    icon: MessageCircle,
    title: "Fala na hora H",
    description:
      "Pratique situações reais: pedir café, viajar, fazer amizade. O inglês que importa.",
  },
];

const steps = [
  {
    step: "01",
    title: "Cria sua conta",
    description: "Rápido e grátis. Leva 30 segundos, prometemos.",
  },
  {
    step: "02",
    title: "Escolhe sua lição",
    description: "Navegue pelas lições e escolha o que mais te anima.",
  },
  {
    step: "03",
    title: "Evangue e ganha XP",
    description: "Estude, pratique e suba de nível. Sim, é viciante.",
  },
];

const testimonials = [
  {
    name: "Ana Silva",
    role: "Estudante",
    text: "Comecei do zero e em 3 meses já conseguia manter uma conversa básica. O app é muito fácil de usar!",
  },
  {
    name: "Carlos Souza",
    role: "Estudante",
    text: "As lições são curtas e diretas. Perfeito para estudar no intervalo do trabalho.",
  },
  {
    name: "Maria Oliveira",
    role: "Estudante",
    text: "Finalmente encontrei uma plataforma que explica inglês de forma simples para brasileiros.",
  },
];

const plans = [
  {
    name: "Grátis",
    price: "R$ 0",
    period: "/mês",
    description: "Pra começar sua jornada",
    features: [
      "Acesso a lições básicas",
      "Progresso ilimitado",
      "Vocabulário essencial",
    ],
    cta: "Começar Grátis",
    variant: "outline" as const,
  },
  {
    name: "Premium",
    price: "R$ 29",
    period: "/mês",
    description: "Pra quem quer ir além",
    features: [
      "Todas as lições",
      "Exercícios avançados",
      "Conversação prática",
      "Suporte prioritário",
    ],
    cta: "Assinar Premium",
    variant: "default" as const,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
            <div className="text-center max-w-3xl mx-auto">
              <Badge className="bg-primary-light text-primary border-0 mb-6 px-4 py-1.5 text-sm font-semibold badge-shine">
                <Sparkles className="h-3.5 w-3.5 mr-1 inline" />
                Seu inglês começa aqui
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6 animate-fade-in">
                Aprenda inglês de um jeito{" "}
                <span className="text-primary">que realmente funciona</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up">
                Lições práticas, vocabulário do dia a dia e progresso que você
                sente. Aprender nunca foi tão divertido.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up-delay-1">
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="px-10 py-6 text-lg font-bold shadow-lg shadow-primary/25 duolingo-btn"
                  >
                    <Rocket className="h-5 w-5 mr-2" />
                    Começar Agora
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-10 py-6 text-lg font-bold duolingo-btn"
                  >
                    Já tenho conta
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 sm:py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
                Por que a galera ama a Nações?
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Pensamos em tudo pra você não desistir no meio caminho.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, i) => (
                <Card
                  key={benefit.title}
                  className={`border-0 shadow-sm duolingo-card animate-slide-up-delay-${i + 1}`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                      <benefit.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
                Como funciona?
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Três passos e você já está no controle.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step) => (
                <div key={step.step} className="text-center">
                  <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center text-xl font-extrabold mx-auto mb-4 float-animation">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-20 sm:py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
                O que dizem nossos alunos
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Milhares de brasileiros já estão nessa com a gente.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <Card key={t.name} className="border-0 shadow-sm duolingo-card">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-base text-foreground mb-4 leading-relaxed">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div>
                      <p className="text-base font-bold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
                Planos pra você
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Comece grátis. Evolua quando quiser.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={
                    plan.name === "Premium"
                      ? "border-primary shadow-md relative duolingo-card"
                      : "border-0 shadow-sm duolingo-card"
                  }
                >
                  {plan.name === "Premium" && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white badge-shine">
                      <Heart className="h-3 w-3 mr-1 inline" />
                      Popular
                    </Badge>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-base text-muted-foreground mb-4">
                      {plan.description}
                    </p>
                    <div className="mb-4">
                      <span className="text-4xl font-extrabold text-foreground">
                        {plan.price}
                      </span>
                      <span className="text-lg text-muted-foreground">
                        {plan.period}
                      </span>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-base">
                          <Check className="h-5 w-5 text-success flex-shrink-0" />
                          <span className="text-foreground">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/signup" className="block">
                      <Button
                        variant={plan.variant}
                        className="w-full py-6 text-lg font-bold duolingo-btn"
                        size="lg"
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 sm:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="float-animation inline-block mb-6">
              <Globe className="h-16 w-16 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
              Bora aprender inglês?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Cria sua conta grátis e começa hoje. Sério, é rápido e divertido.
            </p>
            <Link href="/signup">
              <Button
                size="lg"
                className="px-12 py-6 text-xl font-bold shadow-lg shadow-primary/25 duolingo-btn"
              >
                Criar Conta Grátis
                <Zap className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <span className="font-bold text-foreground">
                Escola de Idiomas Nações
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Escola de Idiomas Nações. Aprenda no seu jeito.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
