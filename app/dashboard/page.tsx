"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  LogOut,
  Users,
  GraduationCap,
  Settings,
} from "lucide-react";
import { gsap } from "gsap";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_LIST,
  getLanguage,
  getLevelLabel,
  isLanguageCode,
  type LanguageCode,
} from "@/lib/languages";

interface Lesson {
  id: string;
  title: string;
  description: string | null;
  level: string;
  language: LanguageCode;
  published: boolean;
}

export default function DashboardPage() {
  const { user, profile, loading: authLoading, signOut, updateLearningLanguage } = useAuth();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [assignedIds, setAssignedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const profileId = profile?.id;
  const profileRole = profile?.role;

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  // Preferência escolhida antes do login com Google (?lang=spanish)
  useEffect(() => {
    if (!profile) return;
    const params = new URLSearchParams(window.location.search);
    const preferred = params.get("lang");
    if (!isLanguageCode(preferred)) return;

    params.delete("lang");
    const query = params.toString();
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`
    );

    if (preferred !== profile.learning_language) {
      updateLearningLanguage(preferred);
    }
  }, [profile, updateLearningLanguage]);

  useEffect(() => {
    if (!user || !profileId) return;
    const userId = user.id;
    const isAdmin = profileRole === "admin";

    async function load() {
      const db = createClient();

      // Alunos veem todas as lições publicadas (autoestudo), filtradas por idioma no cliente.
      // Admins veem todas, inclusive rascunhos.
      const base = db.from("lessons").select("*").order("order");
      const { data: lessonsData } = isAdmin
        ? await base
        : await base.eq("published", true);

      const { data: assignedData } = await db
        .from("student_lessons")
        .select("lesson_id")
        .eq("student_id", userId);

      const { data: progressData } = await db
        .from("lesson_progress")
        .select("lesson_id")
        .eq("user_id", userId)
        .eq("completed", true);

      setLessons((lessonsData as Lesson[] | null) || []);
      setAssignedIds(new Set((assignedData || []).map((a) => a.lesson_id)));
      setCompleted(new Set((progressData || []).map((p) => p.lesson_id)));
      setLoading(false);
    }
    load();
  }, [user, profileId, profileRole]);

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

  const activeLanguageCode: LanguageCode = profile?.learning_language ?? DEFAULT_LANGUAGE;
  const activeLang = getLanguage(activeLanguageCode);
  const languageLessons = lessons.filter(
    (lesson) => (lesson.language ?? DEFAULT_LANGUAGE) === activeLanguageCode
  );
  const totalLessons = languageLessons.length;
  const completedInLanguage = languageLessons.filter((lesson) => completed.has(lesson.id)).length;
  const progress =
    totalLessons > 0 ? Math.round((completedInLanguage / totalLessons) * 100) : 0;

  const firstName = user.email?.split("@")[0] || "aluno";

  return (
    <div ref={ref} className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="dash-item flex items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              E aí, {firstName}!
            </h1>
            <p className="mt-1.5 text-base text-muted">
              {profileRole === "admin"
                ? "Painel de Administração"
                : `Vamos continuar sua jornada no ${activeLang.label.toLowerCase()}?`}
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={() => { signOut(); }}
            className="text-base font-semibold text-muted hover:text-foreground"
          >
            <LogOut className="h-5 w-5 mr-2" />
            Sair
          </Button>
        </div>

        {/* Language picker */}
        <div className="dash-item mt-6">
          <p className="text-sm font-semibold text-muted mb-2">Idioma que você está estudando</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Escolher idioma">
            {LANGUAGE_LIST.map((lang) => {
              const active = lang.code === activeLanguageCode;
              return (
                <button
                  key={lang.code}
                  type="button"
                  aria-pressed={active}
                  title={lang.nativeLabel}
                  onClick={() => {
                    if (!active) updateLearningLanguage(lang.code);
                  }}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-bold transition-all ${
                    active
                      ? "border-primary bg-primary-light text-foreground"
                      : "border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <span
                    className={`h-6 min-w-8 px-1.5 rounded-md border text-[11px] font-extrabold flex items-center justify-center ${lang.badgeClass}`}
                  >
                    {lang.badge}
                  </span>
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Admin Quick Links */}
        {profileRole === "admin" && (
          <div className="dash-item mt-6">
            <Card className="border-primary/30 bg-primary-light">
              <CardContent className="p-5">
                <h2 className="text-lg font-extrabold text-foreground mb-4">Painel Admin</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Link href="/admin/users">
                    <Button variant="outline" className="w-full h-14 text-base font-bold border-border bg-background hover:bg-surface-hover">
                      <Users className="h-5 w-5 mr-2" />
                      Gerenciar Usuários
                    </Button>
                  </Link>
                  <Link href="/admin/lessons">
                    <Button variant="outline" className="w-full h-14 text-base font-bold border-border bg-background hover:bg-surface-hover">
                      <BookOpen className="h-5 w-5 mr-2" />
                      Gerenciar Lições
                    </Button>
                  </Link>
                  <Link href="/admin/students">
                    <Button variant="outline" className="w-full h-14 text-base font-bold border-border bg-background hover:bg-surface-hover">
                      <GraduationCap className="h-5 w-5 mr-2" />
                      Ver Alunos
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Stats grid — 2x2 mobile */}
        <div className="dash-item mt-6 grid grid-cols-2 gap-3">
          <Card className="border-border bg-surface">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="h-5 w-5 text-primary" />
                <span className="text-sm font-semibold text-muted">Sequência</span>
              </div>
              <div className="text-3xl font-extrabold text-foreground">{profile?.streak ?? 0} dias</div>
            </CardContent>
          </Card>
          <Card className="border-border bg-surface">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-5 w-5 text-accent" />
                <span className="text-sm font-semibold text-muted">XP Total</span>
              </div>
              <div className="text-3xl font-extrabold text-foreground">{profile?.total_xp ?? 0}</div>
            </CardContent>
          </Card>
          <Card className="border-border bg-surface">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="h-5 w-5 text-success" />
                <span className="text-sm font-semibold text-muted">Feitas</span>
              </div>
              <div className="text-3xl font-extrabold text-foreground">{completedInLanguage}</div>
            </CardContent>
          </Card>
          <Card className="border-border bg-surface">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <Settings className="h-5 w-5 text-muted" />
                <span className="text-sm font-semibold text-muted">Perfil</span>
              </div>
              <div className="text-3xl font-extrabold text-foreground">{profileRole === "admin" ? "Admin" : "Aluno"}</div>
            </CardContent>
          </Card>
        </div>

        {/* Progress */}
        <div className="dash-item mt-6">
          <Card className="border-border bg-surface">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-base font-bold text-foreground">
                  Seu progresso em {activeLang.label.toLowerCase()}
                </span>
                <span className="text-base font-bold text-primary">{progress}%</span>
              </div>
              <Progress value={progress} className="h-3" />
            </CardContent>
          </Card>
        </div>

        {/* Lessons */}
        <div className="dash-item mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-xl font-extrabold text-foreground">O que estudar hoje?</h2>
            {!loading && (
              <span className="text-sm font-semibold text-muted">
                {totalLessons} {totalLessons === 1 ? "lição" : "lições"} em {activeLang.label.toLowerCase()}
              </span>
            )}
          </div>
          <div className="space-y-3">
            {loading
              ? [...Array(3)].map((_, i) => (
                  <Card key={i} className="border-border bg-surface">
                    <CardContent className="p-5">
                      <Skeleton className="h-6 w-48 mb-2 bg-surface-hover" />
                      <Skeleton className="h-5 w-full bg-surface-hover" />
                    </CardContent>
                  </Card>
                ))
              : languageLessons.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="h-12 w-12 text-muted mx-auto mb-3" />
                    <p className="text-base text-muted">
                      {profileRole === "admin"
                        ? `Nenhuma lição de ${activeLang.label.toLowerCase()} ainda. Crie a primeira em Gerenciar Lições!`
                        : `Ainda não há lições publicadas em ${activeLang.label.toLowerCase()}. Escolha outro idioma ou volte em breve.`}
                    </p>
                  </div>
                ) : languageLessons.map((lesson) => {
                  const isCompleted = completed.has(lesson.id);
                  const isAssigned = assignedIds.has(lesson.id);
                  const lessonLang = getLanguage(lesson.language);
                  return (
                    <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                      <Card className={`border-border bg-surface transition-colors hover:bg-surface-hover ${isCompleted ? "border-success/30" : ""}`}>
                        <CardContent className="p-5 flex items-center gap-4">
                          <div className={`flex-shrink-0 h-12 w-12 rounded-xl flex items-center justify-center ${
                            isCompleted ? "bg-success-light" : "bg-primary-light"
                          }`}>
                            {isCompleted ? (
                              <CheckCircle2 className="h-6 w-6 text-success" />
                            ) : (
                              <BookOpen className="h-6 w-6 text-primary" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-bold text-foreground truncate">
                                {lesson.title}
                              </h3>
                              <Badge variant="secondary" className={`text-[11px] font-bold px-2 py-0.5 flex-shrink-0 border ${lessonLang.badgeClass}`}>
                                {lessonLang.badge}
                              </Badge>
                              <Badge variant="secondary" className="text-xs font-semibold px-2 py-0.5 flex-shrink-0 bg-surface-hover border-border">
                                {getLevelLabel(lesson.level)}
                              </Badge>
                              {profileRole !== "admin" && isAssigned && (
                                <Badge variant="secondary" className="text-xs font-semibold px-2 py-0.5 flex-shrink-0 bg-primary-light border-primary/20 text-primary">
                                  Atribuída
                                </Badge>
                              )}
                              {profileRole === "admin" && !lesson.published && (
                                <Badge variant="secondary" className="text-xs font-semibold px-2 py-0.5 flex-shrink-0 bg-warning-light border-border text-warning">
                                  Rascunho
                                </Badge>
                              )}
                            </div>
                            {lesson.description && (
                              <p className="text-sm text-muted mt-0.5 truncate">
                                {lesson.description}
                              </p>
                            )}
                          </div>
                          <ArrowRight className="h-5 w-5 text-muted flex-shrink-0" />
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
