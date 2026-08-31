"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";

interface Props {
  question: string;
  sentence: string;
  options: string[];
  correct: string;
  hint?: string;
  onAnswer: (correct: boolean) => void;
}

export default function TrueFalse({ question, sentence, options, correct, hint, onAnswer }: Props) {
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

      <div className="bg-surface border border-border rounded-xl p-5 text-center">
        <p className="text-lg font-extrabold text-foreground">{sentence}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {options.map((opt) => {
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
              key={opt}
              onClick={() => !answered && setSelected(opt)}
              disabled={answered}
              className={`p-5 rounded-xl border ${borderClass} ${bgClass} transition-all text-base font-bold text-foreground hover:border-primary/50 disabled:cursor-default`}
            >
              <div className="flex items-center justify-center gap-2">
                {opt === "Verdadeiro" ? "✓" : "✗"} {opt}
                {answered && isCorrectOption && <CheckCircle2 className="h-5 w-5 text-success" />}
                {answered && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-danger" />}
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
