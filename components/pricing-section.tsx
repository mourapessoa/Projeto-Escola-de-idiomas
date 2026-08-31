"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Grátis",
    price: "0",
    period: "pra sempre",
    description: "Comece sem compromisso.",
    features: ["5 lições por nível", "Vocabulário básico", "Exercícios interativos"],
    cta: "Ver Detalhes",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "49",
    period: "/mês",
    description: "Para quem leva a sério.",
    features: ["Licoes ilimitadas", "Todos os níveis", "Vocabulário avançado", "Download offline", "Suporte prioritário"],
    cta: "Começar Premium",
    highlighted: true,
    badge: "Mais popular",
  },
  {
    name: "Anual",
    price: "39",
    period: "/mês",
    description: "Economize 2 meses.",
    features: ["Tudo do Premium", "Economia de R$ 98", "Acesso antecipado", "Bônus exclusivos"],
    cta: "Escolher Anual",
    highlighted: false,
    badge: "Melhor preço",
  },
];

export default function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        opacity: 0,
        y: 24,
        stagger: 0.1,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Planos
          </h2>
          <p className="mt-3 text-base text-muted">
            Cancele quando quiser.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card relative border rounded-2xl p-6 flex flex-col ${
                plan.highlighted
                  ? "border-primary bg-background ring-1 ring-primary/30"
                  : "border-border bg-background"
              }`}
            >
              {plan.badge && (
                <Badge
                  variant={plan.highlighted ? "default" : "secondary"}
                  className="absolute -top-3 left-6 text-[11px] font-semibold px-3 py-0.5 bg-primary text-white border-0"
                >
                  {plan.badge}
                </Badge>
              )}

              <div>
                <h3 className="text-base font-bold text-foreground">{plan.name}</h3>
                <p className="text-xs text-muted mt-0.5">{plan.description}</p>
              </div>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">R${plan.price}</span>
                <span className="text-sm text-muted">{plan.period}</span>
              </div>

              <ul className="mt-5 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/0000000000?text=${encodeURIComponent("Oi, vim do site e quero me inscrever no curso.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block"
              >
                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  className={`w-full h-12 text-sm font-bold ${
                    plan.highlighted
                      ? "bg-primary hover:bg-primary-hover text-white"
                      : "border-border text-foreground hover:bg-surface"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
