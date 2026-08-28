"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers";
import Navbar from "@/components/layout/navbar";
import LessonContentRenderer from "@/components/lesson-content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Spinner from "@/components/ui/spinner";
import { formatDuration } from "@/lib/utils";
import type { Lesson, LessonProgress } from "@/types/database";

export default function LessonPage() {
  const params = useParams();
  const { user } = useAuth();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [progress, setProgress] = useState<LessonProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const supabase = createClient();

      const { data: lessonData } = await supabase
        .from("lessons")
        .select("*")
        .eq("id", params.id)
        .eq("published", true)
        .single();

      if (!lessonData) {
        setLoading(false);
        return;
      }

      setLesson(lessonData);

      const { data: progressData } = await supabase
        .from("lesson_progress")
        .select("*")
        .eq("user_id", user.id)
        .eq("lesson_id", params.id)
        .single();

      setProgress(progressData);
      setLoading(false);
    };

    fetchData();
  }, [user, params.id]);

  const handleComplete = async () => {
    if (!user || !lesson) return;
    setCompleting(true);

    const supabase = createClient();

    if (progress) {
      const { data } = await supabase
        .from("lesson_progress")
        .update({
          progress: 100,
          completed: true,
          completed_at: new Date().toISOString(),
        })
        .eq("id", progress.id)
        .select()
        .single();

      setProgress(data);
    } else {
      const { data } = await supabase
        .from("lesson_progress")
        .insert({
          user_id: user.id,
          lesson_id: lesson.id,
          progress: 100,
          completed: true,
          completed_at: new Date().toISOString(),
        })
        .select()
        .single();

      setProgress(data);
    }

    setCompleting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Spinner size="lg" />
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Lição não encontrada
            </h1>
            <p className="text-muted mb-4">
              Esta lição não existe ou não está disponível.
            </p>
            <Link href="/dashboard">
              <Button>Voltar ao Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const levelLabels = {
    beginner: "Iniciante",
    intermediate: "Intermediário",
    advanced: "Avançado",
  };

  const levelVariants = {
    beginner: "secondary" as const,
    intermediate: "outline" as const,
    advanced: "outline" as const,
  };

  const levelColors = {
    beginner: "bg-accent-light text-accent-foreground",
    intermediate: "bg-primary-light text-primary",
    advanced: "bg-warning-light text-warning",
  };

  const isCompleted = progress?.completed ?? false;

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            ← Voltar ao Dashboard
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-bold text-primary">
              #{lesson.order}
            </span>
            <Badge variant={levelVariants[lesson.level]} className={levelColors[lesson.level]}>{levelLabels[lesson.level]}</Badge>
            <span className="text-sm text-muted">
              ⏱ {formatDuration(lesson.duration)}
            </span>
            {isCompleted && <Badge variant="default" className="bg-success-light text-success">Concluída ✓</Badge>}
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {lesson.title}
          </h1>
          {lesson.description && (
            <p className="text-lg text-muted">{lesson.description}</p>
          )}
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-border p-6 sm:p-8 mb-8 shadow-sm">
          <LessonContentRenderer content={lesson.content} />
        </div>

        {/* Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-gray-900 rounded-xl border border-border p-6 shadow-sm">
          <div>
            {isCompleted ? (
              <p className="text-success font-medium">
                ✓ Você concluiu esta lição!
              </p>
            ) : (
              <p className="text-muted">Estudou o conteúdo?</p>
            )}
          </div>
          {!isCompleted && (
            <Button
              onClick={handleComplete}
              disabled={completing}
              size="lg"
              className="min-h-12 w-full sm:w-auto"
            >
              {completing ? "Salvando..." : "Marcar como Concluída"}
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
