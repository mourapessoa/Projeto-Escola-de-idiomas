"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Star, Trophy } from "lucide-react";
import { LANGUAGE_LIST } from "@/lib/languages";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [sampleIndex, setSampleIndex] = useState(0);
  const sampleLanguage = LANGUAGE_LIST[sampleIndex];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-badge", { opacity: 0, y: 16, duration: 0.4 })
        .from(".hero-title", { opacity: 0, y: 24, duration: 0.5 }, "-=0.2")
        .from(".hero-sub", { opacity: 0, y: 16, duration: 0.4 }, "-=0.2")
        .from(".hero-cta", { opacity: 0, y: 16, duration: 0.4 }, "-=0.15")
        .from(".hero-trust", { opacity: 0, y: 12, duration: 0.3 }, "-=0.1")
        .from(".hero-card", { opacity: 0, y: 20, duration: 0.5 }, "-=0.2");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">
      {/* Gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <div>
            <Badge variant="secondary" className="hero-badge mb-4 text-xs font-semibold px-3 py-1 bg-surface border-border text-primary">
              100% gratuito e de código aberto
            </Badge>

            <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-foreground">
              Aprenda idiomas
              <span className="text-primary"> praticando,</span>
              <br />
              não decorando
            </h1>

            <p className="hero-sub mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              Inglês, espanhol, francês e mandarim — lições curtas de 15 minutos,
              vocabulário do dia a dia e exercícios interativos. Tudo ensinado a
              partir do português, no seu ritmo e de graça.
            </p>

            <div className="hero-cta mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto h-13 px-8 text-base font-bold bg-primary hover:bg-primary-hover">
                  Começar Grátis Agora
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-13 px-8 text-base font-semibold border-border text-foreground hover:bg-surface">
                  Já tenho conta
                </Button>
              </Link>
            </div>

            <div className="hero-trust mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                Grátis para sempre
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                Código aberto (MIT)
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                4 idiomas, uma conta
              </span>
            </div>
          </div>

          {/* Right — Gamification card */}
          <div className="hero-card relative">
            <div className="bg-surface border border-border rounded-2xl p-6 space-y-4">
              {/* Streak */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-primary" />
                  <span className="text-sm font-bold text-foreground">Sequência</span>
                </div>
                <span className="text-2xl font-extrabold text-primary">7 dias</span>
              </div>

              {/* XP */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent" />
                  <span className="text-sm font-bold text-foreground">XP Total</span>
                </div>
                <span className="text-2xl font-extrabold text-accent">1.245</span>
              </div>

              <div className="h-px bg-border" />

              {/* Lição */}
              <div className="bg-background rounded-xl p-4 border border-border">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-muted uppercase tracking-wider">Lição Atual</span>
                  <div className="flex gap-1" role="group" aria-label="Exemplo de lição por idioma">
                    {LANGUAGE_LIST.map((lang, index) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => setSampleIndex(index)}
                        aria-pressed={index === sampleIndex}
                        aria-label={`Ver exemplo em ${lang.label.toLowerCase()}`}
                        title={lang.nativeLabel}
                        className={`h-6 min-w-7 px-1 rounded-md border text-[10px] font-extrabold transition-all ${
                          index === sampleIndex
                            ? lang.badgeClass
                            : "bg-surface border-border text-muted hover:text-foreground"
                        }`}
                      >
                        {lang.badge}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-sm font-bold text-foreground">{sampleLanguage.sample.text}</p>
                {sampleLanguage.sample.pronunciation && (
                  <p className="text-xs font-semibold text-accent mt-0.5">{sampleLanguage.sample.pronunciation}</p>
                )}
                <p className="text-xs text-muted mt-1">
                  {sampleLanguage.sample.translation}
                </p>
              </div>

              <div className="h-px bg-border" />

              {/* Level */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-success" />
                  <span className="text-sm font-bold text-foreground">Nível</span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-foreground">Lv. 12</span>
                  <p className="text-[10px] text-muted">Fluência</p>
                </div>
              </div>

              {/* XP gain */}
              <div className="bg-success-light rounded-lg p-2 text-center">
                <span className="text-xs font-bold text-success">+50 XP Nível Up!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
