"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

export default function StepsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((step, i) => {
        if (!step) return;

        gsap.fromTo(
          step,
          {
            opacity: 0,
            y: 50,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: i * 0.2,
            ease: "elastic.out(1, 0.75)",
            scrollTrigger: {
              trigger: step,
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
            Como funciona?
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Três passos e você já está no controle.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.step}
              ref={(el) => { stepsRef.current[i] = el; }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-extrabold mx-auto mb-5 shadow-lg shadow-primary/30">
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
  );
}
