import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import HeroSection from "@/components/hero-section";
import BenefitsSection from "@/components/benefits-section";
import StepsSection from "@/components/steps-section";
import TestimonialsSection from "@/components/testimonials-section";
import CTASection from "@/components/cta-section";
import PricingSection from "@/components/pricing-section";
import { Globe } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <BenefitsSection />
        <StepsSection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <span className="font-bold text-foreground">
                Escola de Idiomas Nações
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Escola de Idiomas Nações. Aprenda no seu jeito.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
