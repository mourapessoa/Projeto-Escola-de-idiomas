"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Volume2, RotateCcw } from "lucide-react";
import { isAnswerCorrect } from "@/lib/game/engine";
import { getLanguage } from "@/lib/languages";
import { speakText } from "@/lib/speech";

interface Props {
  question: string;
  sentence: string;
  correct: string;
  language?: string;
  accept?: string[];
  hint?: string;
  onAnswer: (correct: boolean) => void;
}

export default function ListenType({ question, sentence, correct, language, accept, hint, onAnswer }: Props) {
  const [answer, setAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const lang = getLanguage(language);
  const isMandarin = lang.code === "mandarin";
  const isCorrect = isAnswerCorrect(answer, correct, accept);

  function speak(rate = 0.85) {
    speakText(sentence, lang.speechLang, rate, {
      onStart: () => setPlaying(true),
      onEnd: () => setPlaying(false),
    });
  }

  const handleSubmit = useCallback(() => {
    if (!answer.trim()) return;
    setAnswered(true);
    setTimeout(() => onAnswer(isCorrect), 1200);
  }, [answer, isCorrect, onAnswer]);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-foreground">{question}</h2>

      {/* Speaker button */}
      <div className="flex justify-center">
        <button
          onClick={() => speak()}
          aria-label="Ouvir áudio"
          className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
        >
          <Volume2 className={`h-10 w-10 text-primary ${playing ? "animate-pulse" : ""}`} />
        </button>
      </div>

      {!answered && (
        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={() => speak()} className="h-10 px-4 text-sm border-border">
            <RotateCcw className="h-4 w-4 mr-1.5" />
            Ouvir novamente
          </Button>
          <Button variant="outline" onClick={() => speak(0.55)} className="h-10 px-4 text-sm border-border">
            <Volume2 className="h-4 w-4 mr-1.5" />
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
          placeholder={isMandarin ? "Digite em caracteres ou pinyin..." : "Digite o que você ouviu..."}
          className="w-full h-14 px-5 rounded-xl bg-surface border border-border text-foreground text-lg font-semibold placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
          autoFocus
        />
      )}

      {hint && !answered && isMandarin && (
        <p className="text-xs text-muted text-center">
          Dica: você pode responder com caracteres (你好) ou pinyin (ni hao).
        </p>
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
