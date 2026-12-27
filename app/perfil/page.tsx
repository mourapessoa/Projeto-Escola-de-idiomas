"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers";
import Navbar from "@/components/layout/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  User,
  Mail,
  Calendar,
  Star,
  Trophy,
  Flame,
  BookOpen,
  Edit2,
  Save,
  Loader2,
  Globe,
} from "lucide-react";
import type { LessonProgress } from "@/types/database";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_LIST,
  getLanguage,
} from "@/lib/languages";

export default function ProfilePage() {
  const { user, profile, loading: authLoading, updateLearningLanguage } = useAuth();
  const [progress, setProgress] = useState<LessonProgress[]>([]);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const supabase = createClient();

      const { data } = await supabase
        .from("lesson_progress")
        .select("*")
        .eq("user_id", user.id)
        .order("completed_at", { ascending: false });

      setProgress(data || []);
      setLoading(false);
    };

    fetchData();
  }, [user]);

  const completedLessons = progress.filter((p) => p.completed);
  const completedCount = completedLessons.length;
  const xpTotal = completedCount * 50;
  const streak = 7;

  const badges: { label: string; unlocked: boolean }[] = [
    { label: "Primeira Lição", unlocked: completedCount >= 1 },
    { label: "5 Lições", unlocked: completedCount >= 5 },
    { label: "10 Lições", unlocked: completedCount >= 10 },
  ];

  const recentLessons = completedLessons.slice(0, 5);

  const handleSave = async () => {
    if (!user || !name.trim()) return;

    setSaving(true);
    const supabase = createClient();

    await supabase
      .from("profiles")
      .update({ name: name.trim() })
      .eq("id", user.id);

    setSaving(false);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const roleLabels: Record<string, string> = {
    student: "Estudante",
    admin: "Administrador",
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-64 rounded-xl" />
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    );
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatCompletedAt = (date: string | null) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
          Meu Perfil
        </h1>

        {/* Profile Info Card */}
        <Card className="border-0 shadow-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-8 w-8 text-primary" />
                </div>
                <div>
                  {editing ? (
                    <div className="flex items-center gap-2">
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-9 max-w-xs"
                        placeholder="Seu nome"
                      />
                      <Button
                        size="sm"
                        onClick={handleSave}
                        disabled={saving || !name.trim()}
                      >
                        {saving ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setEditing(false);
                        }}
                      >
                        Cancelar
                      </Button>
                    </div>
                  ) : (
                    <h2 className="text-xl font-semibold text-foreground">
                      {profile?.name}
                    </h2>
                  )}
                  <Badge variant="secondary" className="mt-1">
                    {roleLabels[profile?.role || "student"]}
                  </Badge>
                </div>
              </div>

              {!editing && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setName(profile?.name || "");
                    setEditing(true);
                  }}
                >
                  <Edit2 className="h-4 w-4 mr-1" />
                  Editar
                </Button>
              )}
            </div>

            {saved && (
              <div className="mb-3 p-2 rounded-lg bg-success-light text-success text-sm font-medium">
                Nome atualizado com sucesso!
              </div>
            )}

            <Separator className="my-4" />

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>{profile?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>
                  Membro desde{" "}
                  {profile?.created_at ? formatDate(profile.created_at) : "—"}
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Globe className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p>
                    Idioma em estudo:{" "}
                    <span className="font-semibold text-foreground">
                      {getLanguage(profile?.learning_language).label}
                    </span>{" "}
                    <span className="text-xs">
                      ({getLanguage(profile?.learning_language).nativeLabel})
                    </span>
                  </p>
                  <div
                    className="flex flex-wrap gap-2 mt-2"
                    role="group"
                    aria-label="Escolher idioma em estudo"
                  >
                    {LANGUAGE_LIST.map((lang) => {
                      const active =
                        (profile?.learning_language ?? DEFAULT_LANGUAGE) === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          aria-pressed={active}
                          title={lang.nativeLabel}
                          onClick={() => {
                            if (!active) updateLearningLanguage(lang.code);
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-all ${
                            active
                              ? "border-primary bg-primary-light text-foreground"
                              : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                          }`}
                        >
                          <span
                            className={`h-5 min-w-7 px-1 rounded border text-[10px] font-extrabold flex items-center justify-center ${lang.badgeClass}`}
                          >
                            {lang.badge}
                          </span>
                          {lang.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    O idioma escolhido define as lições sugeridas no dashboard e o vocabulário em destaque.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Gamification Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{xpTotal}</p>
                <p className="text-xs text-muted-foreground">XP Total</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center">
                <Flame className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{streak}</p>
                <p className="text-xs text-muted-foreground">Dias seguidos</p>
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
                  {progress.length}
                </p>
                <p className="text-xs text-muted-foreground">Em progresso</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Badges */}
        <Card className="border-0 shadow-sm mb-6">
          <CardContent className="p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Conquistas
            </h3>
            <div className="flex flex-wrap gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.label}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    badge.unlocked
                      ? "border-primary/30 bg-primary/5 text-primary"
                      : "border-border bg-muted/50 text-muted-foreground"
                  }`}
                >
                  <Trophy
                    className={`h-4 w-4 ${badge.unlocked ? "text-primary" : "text-muted-foreground/50"}`}
                  />
                  {badge.label}
                  {badge.unlocked && (
                    <span className="text-xs">✓</span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Atividade Recente
            </h3>
            {recentLessons.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Nenhuma lição concluída ainda.
              </p>
            ) : (
              <div className="space-y-3">
                {recentLessons.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-success-light flex items-center justify-center">
                        <Trophy className="h-4 w-4 text-success" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Lição concluída
                        </p>
                        <p className="text-xs text-muted-foreground">
                          +50 XP
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatCompletedAt(item.completed_at)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
