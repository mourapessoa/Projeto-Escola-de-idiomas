"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, Brain, Zap, BarChart3 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: Clock,
    title: "15 minutos por dia",
    description: "Lições rápidas que cabem na sua rotina. Metrô, pausa no trabalho, antes de dormir.",
    stat: "15 min",
    statLabel: "por lição",
  },
  {
    icon: Brain,
    title: "6 tipos de exercício",
    description: "Múltipla escolha, completar lacunas, tradução, ouvir, ordenar palavras e verdadeiro ou falso.",
    stat: "6",
    statLabel: "formas de praticar",
  },
  {
    icon: Zap,
    title: "Vocabulário do dia a dia",
    description:
      "Inglês, espanhol, francês e mandarim: aprenda o que as pessoas realmente usam, sempre a partir do português.",
    stat: "4 idiomas",
    statLabel: "com exemplos práticos",
  },
  {
    icon: BarChart3,
    title: "Acompanhe seu progresso",
    description: "Veja exatamente onde você está e o que falta para dominar cada nível.",
    stat: "100%",
    statLabel: "visível no dashboard",
  },
];

export default function BenefitsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".benefit-item", {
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
    <section ref={ref} className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Por que funciona
          </h2>
          <p className="mt-3 text-base text-muted">
            Feito para quem quer estudar todos os dias, de graça.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="benefit-item bg-surface border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-primary-light flex items-center justify-center">
                  <b.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-foreground">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted leading-relaxed">{b.description}</p>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-xl font-extrabold text-primary">{b.stat}</span>
                    <span className="text-xs text-muted">{b.statLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
