"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, RotateCcw, CheckCircle2, XCircle } from "lucide-react";

interface Props {
  question: string;
  sentence: string;
  correct: string;
  hint?: string;
  onAnswer: (correct: boolean) => void;
}

export default function ListenType({ question, sentence, correct, hint, onAnswer }: Props) {
  const [answer, setAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [playing, setPlaying] = useState(false);

  function normalize(s: string) {
    return s.trim().toLowerCase().replace(/[.,!?;:]/g, "");
  }
  const isCorrect = normalize(answer) === normalize(correct);

  function speak() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(sentence);
    u.lang = "en-US";
    u.rate = 0.85;
    u.onstart = () => setPlaying(true);
    u.onend = () => setPlaying(false);
    window.speechSynthesis.speak(u);
  }

  function replay() {
    speak();
  }

  const handleSubmit = useCallback(() => {
    if (!answer.trim()) return;
    setAnswered(true);
    setTimeout(() => onAnswer(isCorrect), 1200);
  }, [answer, isCorrect, onAnswer]);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-foreground">{question}</h2>

      {/* Speaker button */}
      <div className="flex justify-center">
        <button
          onClick={speak}
          className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
        >
          <Volume2 className={`h-8 w-8 text-primary ${playing ? "animate-pulse" : ""}`} />
        </button>
      </div>

      {!answered && (
        <div className="flex justify-center gap-2">
          <Button variant="outline" onClick={replay} className="h-9 px-3 text-xs border-border">
            <RotateCcw className="h-3.5 w-3.5 mr-1" />
            Ouvir novamente
          </Button>
          <Button variant="outline" onClick={speak} className="h-9 px-3 text-xs border-border">
            <Volume2 className="h-3.5 w-3.5 mr-1" />
            Falar mais devagar
          </Button>
        </div>
      )}

      {!answered && (
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Digite o que você ouviu..."
          className="w-full h-12 px-4 rounded-xl bg-surface border border-border text-foreground text-base font-medium placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
          autoFocus
        />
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
