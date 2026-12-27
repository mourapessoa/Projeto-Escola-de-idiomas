"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Heart, Flame, Star, ArrowRight, RotateCcw, Home, CheckCircle2, X } from "lucide-react";
import MultipleChoice from "./multiple-choice";
import FillBlank from "./fill-blank";
import Translate from "./translate";
import TrueFalse from "./true-false";
import WordOrder from "./word-order";
import ListenType from "./listen-type";
import LessonTeach from "./lesson-teach";
import { type Exercise, generateExercisesFromContent } from "@/lib/game/engine";
import { getLanguage, getLevelLabel, type LanguageCode } from "@/lib/languages";
import Link from "next/link";

type GamePhase = "start" | "teaching" | "playing" | "summary" | "gameover";

interface Props {
  lesson: {
    id: string;
    title: string;
    level: string;
    description: string | null;
    language: LanguageCode;
    content: { objective?: string; blocks: Array<{ type: string; [key: string]: unknown }> };
  };
}

export default function LessonGame({ lesson }: Props) {
  const { user } = useAuth();
  const language = getLanguage(lesson.language);
  const [phase, setPhase] = useState<GamePhase>("start");
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [xp, setXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showXpGain, setShowXpGain] = useState(false);
  const [lastXp, setLastXp] = useState(0);
  const [showAbandon, setShowAbandon] = useState(false);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);

  const heartsRef = useRef(3);
  const totalRef = useRef(0);

  const totalExercises = exercises.length;
  const progress = totalExercises > 0 ? ((currentIndex) / totalExercises) * 100 : 0;

  useEffect(() => {
    heartsRef.current = hearts;
  }, [hearts]);

  useEffect(() => {
    totalRef.current = totalExercises;
  }, [totalExercises]);

  function startLesson() {
    setPhase("teaching");
  }

  function startExercises() {
    const exs = generateExercisesFromContent(lesson.content, lesson.id, lesson.language);
    setExercises(exs);
    setCurrentIndex(0);
    setHearts(3);
    heartsRef.current = 3;
    setXp(0);
    setCorrectCount(0);
    setStreak(0);
    setAnsweredCurrent(false);
    setPhase("playing");
  }

  const handleAnswer = useCallback((correct: boolean) => {
    if (answeredCurrent) return;

    setAnsweredCurrent(true);

    if (correct) {
      setStreak((prev) => {
        const bonus = prev >= 2 ? 5 : 0;
        setXp((p) => p + 10 + bonus);
        setLastXp(10 + bonus);
        setShowXpGain(true);
        setTimeout(() => setShowXpGain(false), 800);
        return prev + 1;
      });
      setCorrectCount((prev) => prev + 1);
    } else {
      setHearts((prev) => {
        heartsRef.current = prev - 1;
        return prev - 1;
      });
      setStreak(0);
    }

    setTimeout(() => {
      const currentHearts = heartsRef.current;
      const total = totalRef.current;
      const isLastExercise = currentIndex + 1 >= total;
      const isGameOver = !correct && currentHearts <= 0;

      if (isGameOver) {
        setPhase("gameover");
      } else if (isLastExercise) {
        setPhase("summary");
      } else {
        setCurrentIndex((prev) => prev + 1);
        setAnsweredCurrent(false);
      }
    }, 1300);
  }, [currentIndex, answeredCurrent]);

  async function saveProgress() {
    if (!user) return;
    const db = createClient();
    const xpEarned = xp;
    const passed = correctCount >= Math.ceil(totalExercises * 0.6);

    const { data: existing } = await db
      .from("lesson_progress")
      .select("id, progress")
      .eq("user_id", user.id)
      .eq("lesson_id", lesson.id)
      .single();

    if (existing) {
      await db
        .from("lesson_progress")
        .update({
          progress: Math.max(existing.progress, Math.round((correctCount / totalExercises) * 100)),
          completed: passed,
          completed_at: passed ? new Date().toISOString() : null,
          xp_earned: xpEarned,
        })
        .eq("id", existing.id);
    } else {
      await db.from("lesson_progress").insert({
        user_id: user.id,
        lesson_id: lesson.id,
        progress: Math.round((correctCount / totalExercises) * 100),
        completed: passed,
        completed_at: passed ? new Date().toISOString() : null,
        xp_earned: xpEarned,
      });
    }

    const now = new Date();
    const today = now.toISOString().split("T")[0];
    const yesterdayMs = now.getTime() - 86400000;
    const yesterday = new Date(yesterdayMs).toISOString().split("T")[0];

    const { data: profile, error: profileError } = await db
      .from("profiles")
      .select("total_xp, streak, last_active_date")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) return;

    const lastDate = profile.last_active_date;
    let newStreak: number;

    if (lastDate === today) {
      newStreak = profile.streak || 1;
    } else if (lastDate === yesterday) {
      newStreak = (profile.streak || 0) + 1;
    } else {
      newStreak = 1;
    }

    const newXp = (profile.total_xp || 0) + xpEarned;
    const newLevel = Math.floor(newXp / 100) + 1;

    await db
      .from("profiles")
      .update({
        total_xp: newXp,
        streak: newStreak,
        last_active_date: today,
        level: newLevel,
      })
      .eq("id", user.id);
  }

  useEffect(() => {
    if (phase === "summary") {
      saveProgress();
    }
  }, [phase]);

  function handleAbandon() {
    setShowAbandon(true);
  }

  function confirmAbandon() {
    setShowAbandon(false);
    setPhase("start");
    setExercises([]);
    setCurrentIndex(0);
    setHearts(3);
    heartsRef.current = 3;
    setXp(0);
    setCorrectCount(0);
    setStreak(0);
    setAnsweredCurrent(false);
  }

  // START SCREEN
  if (phase === "start") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md text-center">
          <Badge variant="secondary" className="mb-4 text-sm font-semibold bg-surface border-border text-primary">
            {language.label} · {getLevelLabel(lesson.level)}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">{lesson.title}</h1>
          {lesson.description && (
            <p className="text-base text-muted mb-6">{lesson.description}</p>
          )}

          <div className="bg-surface border border-border rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-center gap-6 text-base text-muted">
              <div className="flex items-center gap-2">
                <span className="text-xl">📝</span>
                <span>{exercises.length || "~10"} exercícios</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-danger" />
                <span>3 vidas</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-accent" />
                <span>XP disponível</span>
              </div>
            </div>
          </div>

          {lesson.content.objective && (
            <div className="bg-surface border border-border rounded-xl p-5 mb-6 text-left">
              <p className="text-sm font-semibold text-muted uppercase tracking-wider mb-1">Objetivo</p>
              <p className="text-base text-foreground">{lesson.content.objective}</p>
            </div>
          )}

          <Button
            onClick={startLesson}
            className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary-hover"
          >
            Começar Lição
          </Button>

          <Link href="/dashboard" className="mt-4 inline-block">
            <Button variant="ghost" className="text-base text-muted">
              <Home className="h-5 w-5 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // TEACHING SCREEN
  if (phase === "teaching") {
    return (
      <LessonTeach
        title={lesson.title}
        description={lesson.description}
        language={lesson.language}
        content={lesson.content}
        onContinue={startExercises}
      />
    );
  }

  // GAME OVER SCREEN
  if (phase === "gameover") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md text-center">
          <div className="text-7xl mb-4">💔</div>
          <h1 className="text-3xl font-extrabold text-foreground mb-2">Game Over!</h1>
          <p className="text-base text-muted mb-6">Suas vidas acabaram. Tente de novo!</p>

          <div className="bg-surface border border-border rounded-2xl p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-extrabold text-primary">{xp}</p>
                <p className="text-sm text-muted">XP ganho</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-success">{correctCount}</p>
                <p className="text-sm text-muted">Corretas</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-danger">{totalExercises - correctCount}</p>
                <p className="text-sm text-muted">Erradas</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={startLesson} className="flex-1 h-13 text-base font-bold bg-primary hover:bg-primary-hover">
              <RotateCcw className="h-5 w-5 mr-2" />
              Tentar de Novo
            </Button>
            <Link href="/dashboard" className="flex-1">
              <Button variant="outline" className="w-full h-13 text-base font-bold border-border">
                <Home className="h-5 w-5 mr-2" />
                Sair
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // SUMMARY SCREEN
  if (phase === "summary") {
    const accuracy = totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 0;
    const passed = correctCount >= Math.ceil(totalExercises * 0.6);

    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md text-center">
          {passed ? (
            <>
              <div className="text-7xl mb-4">🎉</div>
              <h1 className="text-3xl font-extrabold text-foreground mb-2">Lição Concluída!</h1>
            </>
          ) : (
            <>
              <div className="text-7xl mb-4">😅</div>
              <h1 className="text-3xl font-extrabold text-foreground mb-2">Quase lá!</h1>
              <p className="text-base text-muted mb-2">Você precisa de pelo menos 60% para passar.</p>
            </>
          )}

          <div className="bg-surface border border-border rounded-2xl p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center mb-4">
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <Star className="h-5 w-5 text-accent" />
                  <p className="text-3xl font-extrabold text-accent">{xp}</p>
                </div>
                <p className="text-sm text-muted">XP ganho</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <p className="text-3xl font-extrabold text-success">{accuracy}%</p>
                </div>
                <p className="text-sm text-muted">Precisão</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <Flame className="h-5 w-5 text-primary" />
                  <p className="text-3xl font-extrabold text-primary">{streak}</p>
                </div>
                <p className="text-sm text-muted">Melhor sequência</p>
              </div>
            </div>

            <div className="h-px bg-border my-4" />

            <div className="text-left space-y-3">
              <p className="text-sm font-semibold text-muted uppercase tracking-wider">Resumo</p>
              <div className="flex justify-between text-base">
                <span className="text-muted">Exercícios corretos</span>
                <span className="font-bold text-foreground">{correctCount}/{totalExercises}</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="text-muted">Vidas restantes</span>
                <span className="font-bold text-foreground">{hearts}/3</span>
              </div>
              {passed && (
                <div className="flex justify-between text-base">
                  <span className="text-muted">Status</span>
                  <Badge className="text-xs bg-success-light text-success border-0">Concluída ✓</Badge>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            {passed ? (
              <Link href="/dashboard" className="flex-1">
                <Button className="w-full h-13 text-lg font-bold bg-primary hover:bg-primary-hover">
                  Continuar
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            ) : (
              <Button onClick={startLesson} className="flex-1 h-13 text-lg font-bold bg-primary hover:bg-primary-hover">
                <RotateCcw className="h-5 w-5 mr-2" />
                Tentar de Novo
              </Button>
            )}
            <Link href="/dashboard" className="flex-1">
              <Button variant="outline" className="w-full h-13 text-lg font-bold border-border">
                <Home className="h-5 w-5 mr-2" />
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // PLAYING SCREEN
  const currentExercise = exercises[currentIndex];

  return (
    <div className="min-h-screen bg-background">
      {/* Abandon confirmation modal */}
      {showAbandon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-surface border border-border rounded-2xl p-6 w-full max-w-sm text-center">
            <div className="text-5xl mb-3">🚪</div>
            <h2 className="text-xl font-extrabold text-foreground mb-2">Abandonar Lição?</h2>
            <p className="text-base text-muted mb-6">
              Seu progresso <span className="font-bold text-danger">não será salvo</span> se você sair agora.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowAbandon(false)}
                variant="outline"
                className="flex-1 h-12 text-base font-bold border-border"
              >
                Continuar
              </Button>
              <Button
                onClick={confirmAbandon}
                className="flex-1 h-12 text-base font-bold bg-danger hover:bg-danger/90 text-white"
              >
                Abandonar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Top bar */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center gap-4">
          <button
            onClick={handleAbandon}
            className="text-muted hover:text-foreground transition-colors"
          >
            <span className="text-xl">✕</span>
          </button>
          <div className="flex-1">
            <Progress value={progress} className="h-3" />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Heart className="h-5 w-5 text-danger" />
              <span className="text-lg font-bold text-foreground">{hearts}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="h-5 w-5 text-accent" />
              <span className="text-lg font-bold text-foreground">{xp}</span>
            </div>
          </div>
        </div>
      </div>

      {/* XP gain popup */}
      {showXpGain && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <Badge className="bg-accent text-background text-base font-bold px-4 py-1.5 border-0">
            +{lastXp} XP
          </Badge>
        </div>
      )}

      {/* Exercise */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6">
          <p className="text-sm font-semibold text-muted uppercase tracking-wider">
            {currentIndex + 1} de {totalExercises}
          </p>
        </div>

        {currentExercise?.type === "multiple_choice" && (
          <MultipleChoice
            question={currentExercise.question}
            options={currentExercise.options || []}
            correct={currentExercise.correct as string}
            onAnswer={handleAnswer}
          />
        )}

        {currentExercise?.type === "fill_blank" && (
          <FillBlank
            question={currentExercise.question}
            sentence={currentExercise.sentence || ""}
            correct={currentExercise.correct as string}
            accept={currentExercise.accept}
            hint={currentExercise.hint}
            onAnswer={handleAnswer}
          />
        )}

        {currentExercise?.type === "translate" && (
          <Translate
            question={currentExercise.question}
            prompt={currentExercise.prompt}
            language={lesson.language}
            correct={currentExercise.correct as string}
            accept={currentExercise.accept}
            hint={currentExercise.hint}
            onAnswer={handleAnswer}
          />
        )}

        {currentExercise?.type === "true_false" && (
          <TrueFalse
            question={currentExercise.question}
            sentence={currentExercise.sentence || ""}
            options={currentExercise.options || ["Verdadeiro", "Falso"]}
            correct={currentExercise.correct as string}
            hint={currentExercise.hint}
            onAnswer={handleAnswer}
          />
        )}

        {currentExercise?.type === "word_order" && (
          <WordOrder
            question={currentExercise.question}
            correct={currentExercise.correct as string}
            tokens={currentExercise.tokens}
            joinWith={currentExercise.joinWith}
            hint={currentExercise.hint}
            onAnswer={handleAnswer}
          />
        )}

        {currentExercise?.type === "listen_type" && (
          <ListenType
            question={currentExercise.question}
            sentence={currentExercise.sentence || currentExercise.correct as string}
            correct={currentExercise.correct as string}
            language={lesson.language}
            accept={currentExercise.accept}
            hint={currentExercise.hint}
            onAnswer={handleAnswer}
          />
        )}

        {/* Streak indicator */}
        {streak >= 3 && (
          <div className="mt-6 text-center">
            <Badge className="bg-accent/20 text-accent border-0 text-sm">
              🔥 Sequência de {streak}! +5 XP bônus
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
