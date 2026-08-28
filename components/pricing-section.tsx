"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Heart, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Grátis",
    price: "R$ 0",
    period: "/mês",
    description: "Pra começar sua jornada",
    icon: Zap,
    features: [
      "5 lições básicas",
      "Progresso ilimitado",
      "Vocabulário essencial",
      "Suporte por email",
    ],
    cta: "Começar Grátis",
    variant: "outline" as const,
    popular: false,
  },
  {
    name: "Premium",
    price: "R$ 29",
    period: "/mês",
    description: "O mais popular entre nossos alunos",
    icon: Crown,
    features: [
      "Todas as lições (50+)",
      "Exercícios avançados",
      "Conversação prática",
      "Vocabulário ilimitado",
      "Suporte prioritário",
      "Certificado de conclusão",
    ],
    cta: "Começar Premium",
    variant: "default" as const,
    popular: true,
  },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 50,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            delay: i * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge className="bg-accent-light text-accent-foreground border-0 mb-4 px-3 py-1 text-sm font-semibold">
            Oferta por tempo limitado
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
            Planos que cabem no seu bolso
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Comece grátis. Evolua quando quiser. Cancele quando quiser.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              ref={(el) => { cardsRef.current[i] = el; }}
            >
              <Card
                className={
                  plan.popular
                    ? "border-2 border-primary shadow-lg relative duolingo-card h-full"
                    : "border-0 shadow-sm duolingo-card h-full"
                }
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white badge-shine">
                    <Heart className="h-3 w-3 mr-1 inline" />
                    Mais escolhido
                  </Badge>
                )}
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.popular ? 'bg-primary-light' : 'bg-muted'}`}>
                      <plan.icon className={`h-5 w-5 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {plan.description}
                      </p>
                    </div>
                  </div>

                  <div className="mb-5">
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
                      className={`w-full py-6 text-lg font-bold duolingo-btn ${plan.popular ? 'shadow-lg shadow-primary/25' : ''}`}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>

                  {plan.popular && (
                    <p className="text-center text-sm text-muted-foreground mt-3">
                      <strong className="text-foreground">2.500+</strong> alunos já escolheram o Premium
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-success" />
            <span>Cancele quando quiser</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-success" />
            <span>Sem cartão de crédito</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-success" />
            <span>Garantia de 7 dias</span>
          </div>
        </div>
      </div>
    </section>
  );
}
