"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers";
import Navbar from "@/components/layout/navbar";
import LessonCard from "@/components/lesson-card";
import Card from "@/components/ui/card";
import Spinner from "@/components/ui/spinner";
import EmptyState from "@/components/ui/empty-state";
import type { Lesson, LessonProgress } from "@/types/database";

export default function DashboardPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [progress, setProgress] = useState<LessonProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const supabase = createClient();

      const { data: lessonsData } = await supabase
        .from("lessons")
        .select("*")
        .eq("published", true)
        .order("order", { ascending: true });

      const { data: progressData } = await supabase
        .from("lesson_progress")
        .select("*")
        .eq("user_id", user.id);

      setLessons(lessonsData || []);
      setProgress(progressData || []);
      setLoading(false);
    };

    fetchData();
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Spinner size="lg" />
        </div>
      </div>
    );
  }

  const completedCount = progress.filter((p) => p.completed).length;
  const totalCount = lessons.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const getProgress = (lessonId: string) =>
    progress.find((p) => p.lesson_id === lessonId) || null;

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Olá, {profile?.name || "Estudante"} 👋
          </h1>
          <p className="text-muted mt-1">
            Continue sua jornada no inglês.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{percentage}%</p>
              <p className="text-sm text-muted mt-1">Progresso geral</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">{completedCount}</p>
              <p className="text-sm text-muted mt-1">Lições concluídas</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">{totalCount}</p>
              <p className="text-sm text-muted mt-1">Lições disponíveis</p>
            </div>
          </Card>
        </div>

        {/* Lessons */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Lições Disponíveis
          </h2>
        </div>

        {lessons.length === 0 ? (
          <EmptyState
            icon="📚"
            title="Nenhuma lição disponível"
            description="As lições estão sendo preparadas. Volte em breve!"
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                progress={getProgress(lesson.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
