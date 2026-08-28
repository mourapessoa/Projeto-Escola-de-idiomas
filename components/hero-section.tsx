"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Rocket } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const blobLeftRef = useRef<HTMLDivElement>(null);
  const blobRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Initial states
      gsap.set([badgeRef.current, titleRef.current, subtitleRef.current, buttonsRef.current], {
        opacity: 0,
        y: 40,
      });
      gsap.set([blobLeftRef.current, blobRightRef.current], {
        scale: 0,
        opacity: 0,
      });

      // Animate blobs first (background decoration)
      tl.to(blobLeftRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
      }, 0);

      tl.to(blobRightRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.4,
        ease: "elastic.out(1, 0.5)",
      }, 0.1);

      // Badge entrance
      tl.to(badgeRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "back.out(1.7)",
      }, 0.2);

      // Title - word by word reveal
      tl.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power4.out",
      }, 0.4);

      // Subtitle
      tl.to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
      }, 0.7);

      // Buttons
      tl.to(buttonsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "back.out(1.4)",
      }, 0.9);

      // Floating animation for blobs
      gsap.to(blobLeftRef.current, {
        y: -15,
        x: 10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(blobRightRef.current, {
        y: 15,
        x: -10,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5"
    >
      {/* Decorative blobs */}
      <div
        ref={blobLeftRef}
        className="absolute top-10 left-10 w-32 h-32 bg-primary/15 rounded-full blur-2xl"
      />
      <div
        ref={blobRightRef}
        className="absolute bottom-10 right-10 w-40 h-40 bg-accent/15 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <div ref={badgeRef}>
            <Badge className="bg-primary-light text-primary border-0 mb-6 px-4 py-1.5 text-sm font-semibold badge-shine">
              <Sparkles className="h-3.5 w-3.5 mr-1 inline" />
              Seu inglês começa aqui
            </Badge>
          </div>

          <h1
            ref={titleRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6"
          >
            Aprenda inglês de um jeito{" "}
            <span className="text-primary">que realmente funciona</span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Lições práticas, vocabulário do dia a dia e progresso que você
            sente. Aprender nunca foi tão divertido.
          </p>

          <div
            ref={buttonsRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup">
              <Button
                size="lg"
                className="px-10 py-6 text-lg font-bold shadow-lg shadow-primary/25 duolingo-btn"
              >
                <Rocket className="h-5 w-5 mr-2" />
                Começar Agora
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                size="lg"
                className="px-10 py-6 text-lg font-bold duolingo-btn"
              >
                Já tenho conta
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
