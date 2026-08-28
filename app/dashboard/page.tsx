"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers";
import Navbar from "@/components/layout/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  Trophy,
  Flame,
  Star,
  Clock,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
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
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64 mb-8" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-40 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const completedCount = progress.filter((p) => p.completed).length;
  const totalCount = lessons.length;
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const getProgress = (lessonId: string) =>
    progress.find((p) => p.lesson_id === lessonId) || null;

  const levelLabels: Record<string, string> = {
    beginner: "Iniciante",
    intermediate: "Intermediário",
    advanced: "Avançado",
  };

  const levelColors: Record<string, string> = {
    beginner: "bg-accent-light text-accent-foreground",
    intermediate: "bg-primary-light text-primary",
    advanced: "bg-warning-light text-warning",
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Olá, {profile?.name || "Estudante"} 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Continue sua jornada no inglês.
          </p>
        </div>

        {/* Gamification Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                <Flame className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">7</p>
                <p className="text-xs text-muted-foreground">Sequência</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center">
                <Star className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">240</p>
                <p className="text-xs text-muted-foreground">XP Total</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success-light flex items-center justify-center">
                <Trophy className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {completedCount}
                </p>
                <p className="text-xs text-muted-foreground">Concluídas</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalCount}
                </p>
                <p className="text-xs text-muted-foreground">Disponíveis</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress */}
        <Card className="border-0 shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground">
                Progresso Geral
              </h2>
              <span className="text-sm font-bold text-primary">
                {percentage}%
              </span>
            </div>
            <Progress value={percentage} className="h-2" />
          </CardContent>
        </Card>

        {/* Lessons */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Lições Disponíveis
          </h2>
        </div>

        {lessons.length === 0 ? (
          <Card className="border-0 shadow-sm">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Nenhuma lição disponível
              </h3>
              <p className="text-sm text-muted-foreground">
                As lições estão sendo preparadas. Volte em breve!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {lessons.map((lesson) => {
              const p = getProgress(lesson.id);
              const isCompleted = p?.completed ?? false;
              const progressValue = p?.progress ?? 0;

              return (
                <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                  <Card className="border-0 shadow-sm hover:shadow-md transition-all cursor-pointer group h-full">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-primary">
                            #{lesson.order}
                          </span>
                          <Badge
                            variant="secondary"
                            className={levelColors[lesson.level]}
                          >
                            {levelLabels[lesson.level]}
                          </Badge>
                        </div>
                        {isCompleted && (
                          <Badge className="bg-success-light text-success">
                            ✓
                          </Badge>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {lesson.title}
                      </h3>

                      {lesson.description && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {lesson.description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Clock className="h-3 w-3" />
                        <span>{lesson.duration}min</span>
                      </div>

                      {p && !isCompleted && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">
                              Progresso
                            </span>
                            <span className="font-medium text-foreground">
                              {progressValue}%
                            </span>
                          </div>
                          <Progress value={progressValue} className="h-1.5" />
                        </div>
                      )}

                      <div className="flex items-center justify-end mt-3">
                        <span className="text-xs text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                          {isCompleted ? "Revisar" : "Continuar"}
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
