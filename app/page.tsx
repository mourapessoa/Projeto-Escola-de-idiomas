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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: BookOpen,
    title: "Lições Práticas",
    description:
      "Conteúdo estruturado com exemplos reais do dia a dia para você aprender na prática.",
  },
  {
    icon: TrendingUp,
    title: "Progresso Contínuo",
    description:
      "Acompanhe seu avanço lição a lição e veja sua evolução ao longo do tempo.",
  },
  {
    icon: Trophy,
    title: "Do Básico ao Avançado",
    description:
      "Trilheiros organizados por nível para você aprender no seu ritmo.",
  },
  {
    icon: MessageCircle,
    title: "Conversação Real",
    description:
      "Pratique situações do dia a dia com diálogos e exercícios interativos.",
  },
];

const steps = [
  {
    step: "01",
    title: "Crie sua conta",
    description: "Cadastre-se gratuitamente e comece agora mesmo.",
  },
  {
    step: "02",
    title: "Escolha uma lição",
    description: "Navegue pelas lições disponíveis e escolha por onde começar.",
  },
  {
    step: "03",
    title: "Estude e evolua",
    description: "Absorva o conteúdo, pratique e marque lições como concluídas.",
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
    description: "Para começar sua jornada",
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
    description: "Para quem quer ir além",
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className="text-center max-w-3xl mx-auto">
              <Badge className="bg-primary-light text-primary border-0 mb-6 px-3 py-1 text-xs">
                Seu inglês começa aqui
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                Aprenda inglês de forma{" "}
                <span className="text-primary">simples e prática</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Lições estruturadas, vocabulário do dia a dia e acompanhamento
                de progresso. Aprenda no seu ritmo.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="px-8 text-base shadow-lg shadow-primary/25">
                    Começar Agora
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg" className="px-8 text-base">
                    Já tenho conta
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Por que escolher a Nações?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Uma plataforma pensada para tornar seu aprendizado eficiente e
                envolvente.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="border-0 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Como funciona?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Três passos simples para começar sua jornada no inglês.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step) => (
                <div key={step.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                O que dizem nossos alunos
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Milhares de brasileiros já estão aprendendo com a Nações.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <Card key={t.name} className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-foreground mb-4">{t.text}</p>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Planos para você
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Comece grátis e evolua no seu ritmo.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={
                    plan.name === "Premium"
                      ? "border-primary shadow-md relative"
                      : "border-0 shadow-sm"
                  }
                >
                  {plan.name === "Premium" && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white">
                      Popular
                    </Badge>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {plan.description}
                    </p>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-foreground">
                        {plan.price}
                      </span>
                      <span className="text-muted-foreground">
                        {plan.period}
                      </span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-success" />
                          <span className="text-foreground">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/signup" className="block">
                      <Button
                        variant={plan.variant}
                        className="w-full"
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
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Pronto para começar?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Crie sua conta gratuita e comece a aprender inglês hoje mesmo.
            </p>
            <Link href="/signup">
              <Button size="lg" className="px-8 text-base shadow-lg shadow-primary/25">
                Criar Conta Grátis
                <Zap className="ml-2 h-4 w-4" />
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
              <span className="font-semibold text-foreground">
                Escola de Idiomas Nações
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Escola de Idiomas Nações. Aprenda inglês do seu jeito.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
