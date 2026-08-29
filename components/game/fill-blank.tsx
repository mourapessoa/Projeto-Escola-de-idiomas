"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react";

interface Props {
  question: string;
  sentence: string;
  correct: string;
  hint?: string;
  onAnswer: (correct: boolean) => void;
}

export default function FillBlank({ question, sentence, correct, hint, onAnswer }: Props) {
  const [answer, setAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const isCorrect = answer.trim().toLowerCase() === correct.toLowerCase();

  function handleSubmit() {
    if (!answer.trim()) return;
    setAnswered(true);
    setTimeout(() => onAnswer(isCorrect), 1200);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-foreground">{question}</h2>

      <div className="bg-surface border border-border rounded-xl p-4">
        <p className="text-base text-foreground leading-relaxed font-medium">
          {sentence.split("_____").map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <span className={`inline-block min-w-[100px] mx-1 px-2 py-0.5 rounded-lg border-b-2 text-center font-bold ${
                  answered
                    ? isCorrect
                      ? "border-success text-success bg-success-light"
                      : "border-danger text-danger bg-danger-light"
                    : "border-primary text-primary bg-primary-light"
                }`}>
                  {answered ? correct : (answer || "_____")}
                </span>
              )}
            </span>
          ))}
        </p>
      </div>

      {!answered && (
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Digite sua resposta..."
          className="w-full h-12 px-4 rounded-xl bg-surface border border-border text-foreground text-base font-medium placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
          autoFocus
        />
      )}

      {hint && !answered && (
        <button
          onClick={() => setShowHint(!showHint)}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-primary transition-colors"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          {showHint ? "Ocultar dica" : "Precisa de uma dica?"}
        </button>
      )}
      {showHint && !answered && (
        <p className="text-xs text-muted bg-surface rounded-lg p-2 border border-border">{hint}</p>
      )}

      {answered && (
        <div className={`p-3 rounded-xl text-sm font-semibold ${isCorrect ? "bg-success-light text-success" : "bg-danger-light text-danger"}`}>
          {isCorrect ? "✓ Correto!" : `✗ Resposta correta: ${correct}`}
        </div>
      )}

      {!answered && (
        <Button
          onClick={handleSubmit}
          disabled={!answer.trim()}
          className="w-full h-12 text-sm font-bold bg-primary hover:bg-primary-hover"
        >
          Verificar
        </Button>
      )}
    </div>
  );
}
