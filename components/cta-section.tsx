"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      gsap.set([iconRef.current, titleRef.current, subtitleRef.current, buttonRef.current], {
        opacity: 0,
        y: 30,
      });

      tl.to(iconRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      }, 0);

      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      }, 0.15);

      tl.to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
      }, 0.3);

      tl.to(buttonRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "back.out(1.4)",
      }, 0.45);

      // Continuous float on icon
      gsap.to(iconRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div ref={iconRef} className="inline-block mb-6">
          <Globe className="h-16 w-16 text-primary" />
        </div>
        <h2
          ref={titleRef}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4"
        >
          Bora aprender inglês?
        </h2>
        <p
          ref={subtitleRef}
          className="text-xl text-muted-foreground mb-8 leading-relaxed"
        >
          Cria sua conta grátis e começa hoje. Sério, é rápido e divertido.
        </p>
        <div ref={buttonRef}>
          <Link href="/signup">
            <Button
              size="lg"
              className="px-12 py-6 text-xl font-bold shadow-lg shadow-primary/25 duolingo-btn"
            >
              Criar Conta Grátis
              <Zap className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
