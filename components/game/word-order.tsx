"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, GripVertical, Shuffle } from "lucide-react";

interface Props {
  question: string;
  correct: string;
  hint?: string;
  onAnswer: (correct: boolean) => void;
}

export default function WordOrder({ question, correct, hint, onAnswer }: Props) {
  const words = correct.split(" ");
  const [available, setAvailable] = useState<string[]>(() => [...words].sort(() => Math.random() - 0.5));
  const [placed, setPlaced] = useState<string[]>([]);
  const [answered, setAnswered] = useState(false);

  const isCorrect = placed.join(" ") === correct;

  function addWord(word: string, idx: number) {
    if (answered) return;
    setPlaced((p) => [...p, word]);
    setAvailable((a) => a.filter((_, i) => i !== idx));
  }

  function removeWord(idx: number) {
    if (answered) return;
    const word = placed[idx];
    setPlaced((p) => p.filter((_, i) => i !== idx));
    setAvailable((a) => [...a, word]);
  }

  function shuffle() {
    if (answered) return;
    setAvailable((a) => [...a].sort(() => Math.random() - 0.5));
  }

  function reset() {
    if (answered) return;
    setAvailable([...words].sort(() => Math.random() - 0.5));
    setPlaced([]);
  }

  const handleSubmit = useCallback(() => {
    if (placed.length === 0) return;
    setAnswered(true);
    setTimeout(() => onAnswer(isCorrect), 1200);
  }, [placed, isCorrect, onAnswer]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-foreground">{question}</h2>

      {/* Placed words area */}
      <div className={`min-h-[60px] bg-surface border-2 border-dashed rounded-xl p-4 flex flex-wrap gap-2 items-center transition-colors ${
        answered
          ? isCorrect
            ? "border-success bg-success-light/30"
            : "border-danger bg-danger-light/30"
          : placed.length > 0
            ? "border-primary/50"
            : "border-border"
      }`}>
        {placed.length === 0 && (
          <p className="text-base text-muted">Toque nas palavras para montar a frase...</p>
        )}
        {placed.map((word, i) => (
          <button
            key={`placed-${i}`}
            onClick={() => removeWord(i)}
            disabled={answered}
            className="px-4 py-2 rounded-lg bg-primary text-white text-base font-bold hover:bg-primary-hover transition-colors disabled:cursor-default"
          >
            {word}
          </button>
        ))}
      </div>

      {/* Available words */}
      <div className="flex flex-wrap gap-2">
        {available.map((word, i) => (
          <button
            key={`avail-${i}`}
            onClick={() => addWord(word, i)}
            disabled={answered}
            className="px-4 py-2 rounded-lg bg-background border border-border text-foreground text-base font-bold hover:border-primary/50 hover:bg-primary-light transition-all disabled:cursor-default"
          >
            {word}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={shuffle}
          disabled={answered || available.length === 0}
          className="h-10 px-4 text-sm border-border"
        >
          <Shuffle className="h-4 w-4 mr-1.5" />
          Embaralhar
        </Button>
        <Button
          variant="outline"
          onClick={reset}
          disabled={answered || placed.length === 0}
          className="h-10 px-4 text-sm border-border"
        >
          Limpar
        </Button>
      </div>

      {/* Answer feedback */}
      {answered && (
        <div className={`p-4 rounded-xl text-base font-semibold ${isCorrect ? "bg-success-light text-success" : "bg-danger-light text-danger"}`}>
          {isCorrect ? "✓ Correto!" : `✗ Resposta correta: ${correct}`}
        </div>
      )}

      {/* Submit */}
      {!answered && (
        <Button
          onClick={handleSubmit}
          disabled={placed.length === 0}
          className="w-full h-13 text-base font-bold bg-primary hover:bg-primary-hover"
        >
          Verificar
        </Button>
      )}
    </div>
  );
}
