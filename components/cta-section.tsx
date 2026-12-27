"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".cta-content", {
        opacity: 0,
        y: 24,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="cta-content bg-surface border border-border rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Bora aprender um novo idioma?
          </h2>
          <p className="mt-4 text-base text-muted leading-relaxed">
            Estude inglês, espanhol, francês ou mandarim no seu ritmo, de graça e com o código aberto. Crie sua conta e comece hoje.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <Link href="/signup">
              <Button size="lg" className="h-13 px-8 text-base font-bold bg-primary hover:bg-primary-hover">
                Criar Conta Grátis
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              Sem cartão de crédito
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              Código aberto (MIT)
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              Feito para a comunidade
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
