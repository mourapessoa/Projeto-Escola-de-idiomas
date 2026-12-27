"use client";

import { useState, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Lightbulb, Shuffle } from "lucide-react";

interface Props {
  question: string;
  correct: string;
  tokens?: string[];
  joinWith?: string;
  hint?: string;
  onAnswer: (correct: boolean) => void;
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function WordOrder({ question, correct, tokens, joinWith = " ", hint, onAnswer }: Props) {
  const initialTokens = useMemo(() => {
    if (tokens && tokens.length > 0) return tokens;
    return joinWith === "" ? Array.from(correct) : correct.split(/\s+/);
  }, [tokens, correct, joinWith]);

  const [available, setAvailable] = useState<string[]>(() => shuffle(initialTokens));
  const [placed, setPlaced] = useState<string[]>([]);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const characterMode = joinWith === "";
  const isCorrect = placed.join(joinWith) === correct;

  function addToken(token: string, idx: number) {
    if (answered) return;
    setPlaced((p) => [...p, token]);
    setAvailable((a) => a.filter((_, i) => i !== idx));
  }

  function removeToken(idx: number) {
    if (answered) return;
    const token = placed[idx];
    setPlaced((p) => p.filter((_, i) => i !== idx));
    setAvailable((a) => [...a, token]);
  }

  function reshuffle() {
    if (answered) return;
    setAvailable((a) => shuffle(a));
  }

  function reset() {
    if (answered) return;
    setAvailable(shuffle(initialTokens));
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

      {hint && (
        <div>
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 text-sm text-muted hover:text-primary transition-colors"
          >
            <Lightbulb className="h-4 w-4" />
            {showHint ? "Ocultar dica" : "Precisa de uma dica?"}
          </button>
          {showHint && !answered && (
            <p className="mt-2 text-sm text-muted bg-surface rounded-lg p-3 border border-border">{hint}</p>
          )}
        </div>
      )}

      {/* Placed tokens area */}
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
          <p className="text-base text-muted">
            {characterMode
              ? "Toque nos caracteres para montar a frase..."
              : "Toque nas palavras para montar a frase..."}
          </p>
        )}
        {placed.map((token, i) => (
          <button
            key={`placed-${i}`}
            onClick={() => removeToken(i)}
            disabled={answered}
            className="px-4 py-2 rounded-lg bg-primary text-white text-base font-bold hover:bg-primary-hover transition-colors disabled:cursor-default"
          >
            {token}
          </button>
        ))}
      </div>

      {/* Available tokens */}
      <div className="flex flex-wrap gap-2">
        {available.map((token, i) => (
          <button
            key={`avail-${i}`}
            onClick={() => addToken(token, i)}
            disabled={answered}
            className="px-4 py-2 rounded-lg bg-background border border-border text-foreground text-base font-bold hover:border-primary/50 hover:bg-primary-light transition-all disabled:cursor-default"
          >
            {token}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={reshuffle}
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
