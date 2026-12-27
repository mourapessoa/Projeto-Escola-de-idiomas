import Navbar from "@/components/layout/navbar";
import HeroSection from "@/components/hero-section";
import LanguagesSection from "@/components/languages-section";
import BenefitsSection from "@/components/benefits-section";
import StepsSection from "@/components/steps-section";
import CTASection from "@/components/cta-section";
import { Globe } from "lucide-react";

const GITHUB_URL = "https://github.com/mourapessoa/Projeto-Escola-de-idiomas";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <LanguagesSection />
        <BenefitsSection />
        <StepsSection />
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
            <p className="text-sm text-muted-foreground text-center sm:text-right">
              © 2026 Escola de Idiomas Nações. Projeto de código aberto sob{" "}
              <a
                href={`${GITHUB_URL}/blob/master/LICENSE`}
                className="font-semibold text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                licença MIT
              </a>{" "}
              ·{" "}
              <a
                href={GITHUB_URL}
                className="font-semibold text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
