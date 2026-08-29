"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Mariana S.",
    role: "Estudante de Marketing",
    text: "Em 2 mês eu já estava assistindo série sem legenda. O método é direto e funciona de verdade.",
    highlight: "sem legenda",
  },
  {
    name: "Pedro L.",
    role: "Desenvolvedor",
    text: "A lição de 15 minutos cabia perfeitamente no meu intervalo de almoço. Nunca consegui manter uma rotina assim.",
    highlight: "15 minutos",
  },
  {
    name: "Ana Clara R.",
    role: "Estudante de Enfermagem",
    text: "Precisava de inglês pro intercâmbio. O vocabulário do dia a dia me ajudou muito mais que cursinho tradicional.",
    highlight: "vocabulário do dia a dia",
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        opacity: 0,
        y: 20,
        stagger: 0.12,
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
            O que dizem nossos alunos
          </h2>
          <p className="mt-3 text-base text-muted">
            +2.500 alunos já estão aprendendo com a gente.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-card snap-start flex-shrink-0 w-[280px] sm:w-auto bg-surface border border-border rounded-2xl p-6"
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-4 pt-3 border-t border-border">
                <div className="text-sm font-bold text-foreground">{t.name}</div>
                <div className="text-xs text-muted">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
