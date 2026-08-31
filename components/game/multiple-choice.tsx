"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";

interface Props {
  question: string;
  options: string[];
  correct: string;
  onAnswer: (correct: boolean) => void;
}

export default function MultipleChoice({ question, options, correct, onAnswer }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const isCorrect = selected === correct;

  function handleSubmit() {
    if (!selected) return;
    setAnswered(true);
    setTimeout(() => onAnswer(isCorrect), 1200);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-foreground">{question}</h2>

      <div className="space-y-3">
        {options.map((opt, i) => {
          const isSelected = selected === opt;
          const isCorrectOption = opt === correct;
          let borderClass = "border-border";
          let bgClass = "bg-surface";

          if (answered) {
            if (isCorrectOption) {
              borderClass = "border-success";
              bgClass = "bg-success-light";
            } else if (isSelected && !isCorrect) {
              borderClass = "border-danger";
              bgClass = "bg-danger-light";
            }
          } else if (isSelected) {
            borderClass = "border-primary";
            bgClass = "bg-primary-light";
          }

          return (
            <button
              key={i}
              onClick={() => !answered && setSelected(opt)}
              disabled={answered}
              className={`w-full text-left p-4 rounded-xl border ${borderClass} ${bgClass} transition-all text-base font-semibold text-foreground hover:border-primary/50 disabled:cursor-default`}
            >
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 h-8 w-8 rounded-lg bg-background border border-border flex items-center justify-center text-sm font-bold text-muted">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{opt}</span>
                {answered && isCorrectOption && (
                  <CheckCircle2 className="h-6 w-6 text-success flex-shrink-0" />
                )}
                {answered && isSelected && !isCorrect && (
                  <XCircle className="h-6 w-6 text-danger flex-shrink-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`p-4 rounded-xl text-base font-semibold ${isCorrect ? "bg-success-light text-success" : "bg-danger-light text-danger"}`}>
          {isCorrect ? "✓ Correto!" : `✗ Resposta correta: ${correct}`}
        </div>
      )}

      {!answered && (
        <Button
          onClick={handleSubmit}
          disabled={!selected}
          className="w-full h-13 text-base font-bold bg-primary hover:bg-primary-hover"
        >
          Verificar
        </Button>
      )}
    </div>
  );
}
