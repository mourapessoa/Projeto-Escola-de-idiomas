"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "1",
    title: "Crie sua conta",
    description: "Escolha entre inglês, espanhol, francês ou mandarim. Leva menos de um minuto e é grátis.",
  },
  {
    number: "2",
    title: "Escolha por onde começar",
    description: "Lições para iniciante, intermediário e avançado, sempre a partir do português.",
  },
  {
    number: "3",
    title: "Estude 15 minutos",
    description: "Lições curtas que cabem na sua rotina.",
  },
  {
    number: "4",
    title: "Acompanhe o progresso",
    description: "Veja sua evolução no dashboard.",
  },
];

export default function StepsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".step-item", {
        opacity: 0,
        x: -20,
        stagger: 0.12,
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
            Como funciona
          </h2>
          <p className="mt-3 text-base text-muted">
            Quatro passos simples para começar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div
              key={s.number}
              className="step-item bg-background border border-border rounded-2xl p-6 text-center"
            >
              <div className="inline-flex h-12 w-12 rounded-full bg-primary text-white items-center justify-center text-lg font-bold mb-4">
                {s.number}
              </div>
              <h3 className="text-base font-bold text-foreground">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
