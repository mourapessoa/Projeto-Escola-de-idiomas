"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Heart } from "lucide-react";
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
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
            Planos pra você
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Comece grátis. Evolua quando quiser.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              ref={(el) => { cardsRef.current[i] = el; }}
            >
              <Card
                className={
                  plan.name === "Premium"
                    ? "border-primary shadow-md relative duolingo-card h-full"
                    : "border-0 shadow-sm duolingo-card h-full"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
