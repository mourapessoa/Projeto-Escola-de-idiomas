"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Lightbulb } from "lucide-react";
import { isAnswerCorrect } from "@/lib/game/engine";
import { getLanguage } from "@/lib/languages";

interface Props {
  question: string;
  /** Texto em português a ser traduzido (enviado pelo motor) */
  prompt?: string;
  language?: string;
  correct: string;
  accept?: string[];
  hint?: string;
  onAnswer: (correct: boolean) => void;
}

function extractPrompt(question: string): string {
  return question
    .replace(/^Como se diz\s+/, "")
    .replace(/\s+em\s+[^?]+\?$/, "")
    .replace(/^"|"$/g, "");
}

export default function Translate({ question, prompt, language, correct, accept, hint, onAnswer }: Props) {
  const [answer, setAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const lang = getLanguage(language);
  const promptText = prompt ?? extractPrompt(question);
  const isCorrect = isAnswerCorrect(answer, correct, accept);

  function handleSubmit() {
    if (!answer.trim()) return;
    setAnswered(true);
    setTimeout(() => onAnswer(isCorrect), 1200);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-foreground">{question}</h2>

      <div className="bg-surface border border-border rounded-xl p-5 text-center">
        <p className="text-sm text-muted mb-1">Escreva {lang.questionLabel}:</p>
        <p className="text-2xl font-extrabold text-foreground">{promptText}</p>
      </div>

      {!answered && (
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Digite a tradução..."
          className="w-full h-14 px-5 rounded-xl bg-surface border border-border text-foreground text-lg font-semibold placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
          autoFocus
        />
      )}

      {hint && !answered && (
        <button
          onClick={() => setShowHint(!showHint)}
          className="flex items-center gap-1.5 text-sm text-muted hover:text-primary transition-colors"
        >
          <Lightbulb className="h-4 w-4" />
          {showHint ? "Ocultar dica" : "Precisa de uma dica?"}
        </button>
      )}
      {showHint && !answered && (
        <p className="text-sm text-muted bg-surface rounded-lg p-3 border border-border">{hint}</p>
      )}

      {answered && (
        <div className={`p-4 rounded-xl text-base font-semibold ${isCorrect ? "bg-success-light text-success" : "bg-danger-light text-danger"}`}>
          {isCorrect ? "✓ Correto!" : `✗ Resposta correta: ${correct}`}
        </div>
      )}

      {!answered && (
        <Button
          onClick={handleSubmit}
          disabled={!answer.trim()}
          className="w-full h-13 text-base font-bold bg-primary hover:bg-primary-hover"
        >
          Verificar
        </Button>
      )}
    </div>
  );
}
