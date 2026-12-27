"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, Languages } from "lucide-react";
import { LANGUAGE_LIST } from "@/lib/languages";

gsap.registerPlugin(ScrollTrigger);

export default function LanguagesSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".language-card", {
        opacity: 0,
        y: 24,
        stagger: 0.08,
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
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-3">
            <Languages className="h-4 w-4" />
            Quatro idiomas, uma plataforma
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Qual idioma você quer aprender?
          </h2>
          <p className="mt-3 text-base text-muted">
            Todas as lições são ensinadas a partir do português. Escolha um
            idioma para começar — e troque quando quiser.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {LANGUAGE_LIST.map((lang) => (
            <div
              key={lang.code}
              className="language-card flex flex-col bg-background border border-border rounded-2xl p-6 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`h-11 w-11 flex-shrink-0 rounded-xl border text-sm font-extrabold flex items-center justify-center ${lang.badgeClass}`}
                  >
                    {lang.badge}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-extrabold text-foreground leading-tight">
                      {lang.label}
                    </h3>
                    <p className="text-sm text-muted">{lang.nativeLabel}</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-muted bg-surface border border-border rounded-full px-2.5 py-1 whitespace-nowrap">
                  a partir do português
                </span>
              </div>

              <p className="text-sm text-muted leading-relaxed mb-4">
                {lang.description}
              </p>

              <div className="bg-surface border border-border rounded-xl px-4 py-3 mb-5">
                <p className="text-base font-bold text-foreground">{lang.sample.text}</p>
                {lang.sample.pronunciation && (
                  <p className="text-xs font-semibold text-accent mt-0.5">
                    {lang.sample.pronunciation}
                  </p>
                )}
                <p className="text-sm text-muted mt-1">{lang.sample.translation}</p>
              </div>

              <div className="mt-auto">
                <Link
                  href={`/signup?lang=${lang.code}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  Começar em {lang.label.toLowerCase()}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
