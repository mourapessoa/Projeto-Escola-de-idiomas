"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Ana Silva",
    role: "Estudante há 3 meses",
    text: "Comecei do zero e em 3 meses já conseguia manter uma conversa básica. O app é muito fácil de usar!",
    rating: 5,
    highlight: "do zero à conversação",
  },
  {
    name: "Carlos Souza",
    role: "Estudante há 2 meses",
    text: "As lições são curtas e diretas. Perfeito para estudar no intervalo do trabalho.",
    rating: 5,
    highlight: "15 min por dia",
  },
  {
    name: "Maria Oliveira",
    role: "Estudante há 4 meses",
    text: "Finalmente encontrei uma plataforma que explica inglês de forma simples para brasileiros.",
    rating: 5,
    highlight: "explicação clara",
  },
];

export default function TestimonialsSection() {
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
            y: 40,
            rotateX: 15,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            delay: i * 0.15,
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
    <section ref={sectionRef} className="py-20 sm:py-24 bg-surface">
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
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              ref={(el) => { cardsRef.current[i] = el; }}
            >
              <Card className="border-0 shadow-sm duolingo-card h-full">
                <CardContent className="p-6">
                  <Quote className="h-8 w-8 text-primary/20 mb-3" />
                  <div className="flex gap-1 mb-3">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star
                        key={j}
                        className="h-5 w-5 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="text-base text-foreground mb-4 leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base font-bold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                    <span className="text-xs font-bold text-primary bg-primary-light px-2 py-1 rounded-full">
                      {t.highlight}
                    </span>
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
