"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, TrendingUp, Trophy, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: BookOpen,
    title: "Aprenda no seu ritmo",
    description:
      "Lições de 15 minutos que cabem na sua rotina. Estude no metrô, no intervalo, antes de dormir.",
    stat: "15 min",
    statLabel: "por lição",
  },
  {
    icon: TrendingUp,
    title: "Veja sua evolução",
    description:
      "XP, sequências e badges te mantêm motivado. Cada lição concluída é uma vitória.",
    stat: "3x",
    statLabel: "mais rápido",
  },
  {
    icon: Trophy,
    title: "Do zero ao fluente",
    description:
      "Trilhas organizadas por nível. Você escolhe o ritmo, a gente cuida do caminho.",
    stat: "50+",
    statLabel: "lições",
  },
  {
    icon: MessageCircle,
    title: "Fala na hora H",
    description:
      "Pratique situações reais: pedir café, viajar, fazer amizade. O inglês que importa.",
    stat: "92%",
    statLabel: "aprovam",
  },
];

export default function BenefitsSection() {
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
            y: 60,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            delay: i * 0.15,
            ease: "back.out(1.4)",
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
    <section ref={sectionRef} className="py-20 sm:py-24 bg-surface">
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
            <div
              key={benefit.title}
              ref={(el) => { cardsRef.current[i] = el; }}
            >
              <Card className="border-0 shadow-sm duolingo-card h-full">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    {benefit.description}
                  </p>
                  <div className="inline-flex items-center gap-1.5 bg-primary-light text-primary px-3 py-1 rounded-full text-sm font-bold">
                    <span>{benefit.stat}</span>
                    <span className="text-xs font-medium opacity-80">{benefit.statLabel}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
