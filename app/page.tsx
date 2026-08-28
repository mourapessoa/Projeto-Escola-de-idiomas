import Link from "next/link";
import Navbar from "@/components/layout/navbar";

const benefits = [
  {
    icon: "🎯",
    title: "Lições Práticas",
    description:
      "Conteúdo estruturado com exemplos reais do dia a dia para você aprender na prática.",
  },
  {
    icon: "📈",
    title: "Progresso Contínuo",
    description:
      "Acompanhe seu avanço lição a lição e veja sua evolução ao longo do tempo.",
  },
  {
    icon: "🏆",
    title: "Do Básico ao Avançado",
    description:
      "Trilheiros organizados por nível para você aprender no seu ritmo.",
  },
];

const steps = [
  {
    step: "01",
    title: "Crie sua conta",
    description: "Cadastre-se gratuitamente e comece agora mesmo.",
  },
  {
    step: "02",
    title: "Escolha uma lição",
    description: "Navegue pelas lições disponíveis e escolha por onde começar.",
  },
  {
    step: "03",
    title: "Estude e evolua",
    description: "Absorva o conteúdo, pratique e marque lições como concluídas.",
  },
];

const lessons = [
  {
    number: 1,
    title: "Introduzindo-se",
    description: "Aprenda a se apresentar em inglês de forma natural.",
    level: "Iniciante",
  },
  {
    number: 2,
    title: "Saudações",
    description: "Hello, Hi, Good morning — saiba quando usar cada uma.",
    level: "Iniciante",
  },
  {
    number: 3,
    title: "De onde você é?",
    description: "Países, nacionalidades e como falar de onde você vem.",
    level: "Iniciante",
  },
  {
    number: 4,
    title: "Rotina Diária",
    description: "Vocabulário para descrever seu dia a dia em inglês.",
    level: "Iniciante",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary-light rounded-full mb-6">
                Seu inglês começa aqui
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                Aprenda inglês de forma{" "}
                <span className="text-primary">simples e prática</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted mb-8 max-w-2xl mx-auto">
                Lições estruturadas, vocabulário do dia a dia e acompanhamento
                de progresso. Aprenda no seu ritmo.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-primary rounded-lg hover:bg-primary-hover transition-colors shadow-lg shadow-primary/25"
                >
                  Começar Agora
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-foreground border border-border rounded-lg hover:bg-surface-hover transition-colors"
                >
                  Já tenho conta
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Por que escolher a Nações?
              </h2>
              <p className="text-muted max-w-xl mx-auto">
                Uma plataforma pensada para tornar seu aprendizado eficiente e
                envolvente.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-white dark:bg-gray-900 rounded-xl p-8 border border-border text-center"
                >
                  <span className="text-4xl mb-4 block">{benefit.icon}</span>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Como funciona?
              </h2>
              <p className="text-muted max-w-xl mx-auto">
                Três passos simples para começar sua jornada no inglês.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step) => (
                <div key={step.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Course Preview */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Conheça nossas lições
              </h2>
              <p className="text-muted max-w-xl mx-auto">
                Lições práticas com conteúdo real para você começar hoje.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {lessons.map((lesson) => (
                <div
                  key={lesson.number}
                  className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-border hover:shadow-md transition-shadow shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm font-bold text-primary">
                      #{lesson.number}
                    </span>
                    <span className="text-xs font-medium text-accent bg-accent-light px-2 py-0.5 rounded-full">
                      {lesson.level}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1">
                    {lesson.title}
                  </h3>
                  <p className="text-sm text-muted">{lesson.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Pronto para começar?
            </h2>
            <p className="text-lg text-muted mb-8">
              Crie sua conta gratuita e comece a aprender inglês hoje mesmo.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-primary rounded-lg hover:bg-primary-hover transition-colors shadow-lg shadow-primary/25"
            >
              Criar Conta Grátis
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🌍</span>
              <span className="font-semibold text-foreground">Escola de Idiomas Nações</span>
            </div>
            <p className="text-sm text-muted">
              © 2026 Escola de Idiomas Nações. Aprenda inglês do seu jeito.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
