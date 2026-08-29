"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import {
  Flame,
  Star,
  Trophy,
  BookOpen,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { gsap } from "gsap";

interface Profile {
  total_xp: number;
  streak: number;
  level: number;
}

interface Lesson {
  id: string;
  title: string;
  description: string | null;
  level: string;
  position: number;
  is_completed?: boolean;
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const db = createClient();
      const { data: lessonsData } = await db
        .from("lessons")
        .select("*")
        .order("position");
      const { data: progressData } = await db
        .from("lesson_progress")
        .select("lesson_id")
        .eq("user_id", user!.id)
        .eq("completed", true);
      const { data: profileData } = await db
        .from("profiles")
        .select("total_xp, streak, level")
        .eq("id", user!.id)
        .single();
      setLessons(lessonsData || []);
      setCompleted(new Set(progressData?.map((p) => p.lesson_id) || []));
      setProfile(profileData);
      setLoading(false);
    }
    load();
  }, [user]);

  useEffect(() => {
    if (loading || !ref.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.from(".dash-item", {
      opacity: 0,
      y: 16,
      stagger: 0.06,
      duration: 0.4,
      ease: "power3.out",
    });
  }, [loading]);

  if (authLoading || !user) return null;

  const totalLessons = lessons.length;
  const completedCount = completed.size;
  const progress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const firstName = user.email?.split("@")[0] || "aluno";

  return (
    <div ref={ref} className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="dash-item">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            E aí, {firstName}!
          </h1>
          <p className="mt-1 text-sm text-muted">
            Vamos continuar sua jornada no inglês?
          </p>
        </div>

        {/* Stats grid — 2x2 mobile */}
        <div className="dash-item mt-6 grid grid-cols-2 gap-3">
          <Card className="border-border bg-surface">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Flame className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-muted">Sequência</span>
              </div>
              <div className="text-2xl font-extrabold text-foreground">{profile?.streak ?? 0} dias</div>
            </CardContent>
          </Card>
          <Card className="border-border bg-surface">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Star className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium text-muted">XP Total</span>
              </div>
              <div className="text-2xl font-extrabold text-foreground">{profile?.total_xp ?? 0}</div>
            </CardContent>
          </Card>
          <Card className="border-border bg-surface">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="h-4 w-4 text-success" />
                <span className="text-xs font-medium text-muted">Feitas</span>
              </div>
              <div className="text-2xl font-extrabold text-foreground">{completedCount}</div>
            </CardContent>
          </Card>
          <Card className="border-border bg-surface">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="h-4 w-4 text-muted" />
                <span className="text-xs font-medium text-muted">Nível</span>
              </div>
              <div className="text-2xl font-extrabold text-foreground">{profile?.level ?? 1}</div>
            </CardContent>
          </Card>
        </div>

        {/* Progress */}
        <div className="dash-item mt-6">
          <Card className="border-border bg-surface">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-foreground">Seu progresso</span>
                <span className="text-sm font-bold text-primary">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Lessons */}
        <div className="dash-item mt-8">
          <h2 className="text-lg font-extrabold text-foreground mb-4">O que estudar hoje?</h2>
          <div className="space-y-3">
            {loading
              ? [...Array(3)].map((_, i) => (
                  <Card key={i} className="border-border bg-surface">
                    <CardContent className="p-4">
                      <Skeleton className="h-5 w-48 mb-2 bg-surface-hover" />
                      <Skeleton className="h-4 w-full bg-surface-hover" />
                    </CardContent>
                  </Card>
                ))
              : lessons.map((lesson) => {
                  const isCompleted = completed.has(lesson.id);
                  return (
                    <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                      <Card className={`border-border bg-surface transition-colors hover:bg-surface-hover ${isCompleted ? "border-success/30" : ""}`}>
                        <CardContent className="p-4 flex items-center gap-3">
                          <div className={`flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center ${
                            isCompleted ? "bg-success-light" : "bg-primary-light"
                          }`}>
                            {isCompleted ? (
                              <CheckCircle2 className="h-5 w-5 text-success" />
                            ) : (
                              <BookOpen className="h-5 w-5 text-primary" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-bold text-foreground truncate">
                                {lesson.title}
                              </h3>
                              <Badge variant="secondary" className="text-[10px] font-semibold px-1.5 py-0 flex-shrink-0 bg-surface-hover border-border">
                                {lesson.level}
                              </Badge>
                            </div>
                            {lesson.description && (
                              <p className="text-xs text-muted mt-0.5 truncate">
                                {lesson.description}
                              </p>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted flex-shrink-0" />
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
          </div>
        </div>
      </div>
    </div>
  );
}
