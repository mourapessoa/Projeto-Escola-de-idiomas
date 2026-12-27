"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import Spinner from "@/components/ui/spinner";
import Link from "next/link";
import type { Lesson, Profile } from "@/types/database";
import { getLanguage, getLevelLabel } from "@/lib/languages";
import { UserPlus } from "lucide-react";

export default function AdminDashboardPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [students, setStudents] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();
      
      const { data: lessonsData } = await supabase
        .from("lessons")
        .select("*")
        .order("order", { ascending: true });

      const { data: studentsData } = await supabase
        .from("profiles")
        .select("*")
        .eq("role", "student")
        .order("created_at", { ascending: false });

      setLessons(lessonsData || []);
      setStudents(studentsData || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const totalLessons = lessons.length;
  const published = lessons.filter((l) => l.published).length;
  const drafts = totalLessons - published;
  const totalStudents = students.length;

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-8">
        Dashboard Administrativo
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="text-center">
            <p className="text-3xl font-bold text-primary">{totalStudents}</p>
            <p className="text-sm text-muted mt-1">Total de Alunos</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <p className="text-3xl font-bold text-accent">{totalLessons}</p>
            <p className="text-sm text-muted mt-1">Total de Lições</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <p className="text-3xl font-bold text-success">{published}</p>
            <p className="text-sm text-muted mt-1">Publicadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <p className="text-3xl font-bold text-warning">{drafts}</p>
            <p className="text-sm text-muted mt-1">Rascunhos</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Lições Recentes
        </h2>
        <div className="flex gap-2">
          <Link
            href="/admin/users"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-primary bg-primary-light rounded-lg hover:bg-primary/10 transition-colors"
          >
            <UserPlus className="h-4 w-4 mr-1.5" />
            Gerenciar Usuários
          </Link>
          <Link
            href="/admin/lessons/new"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-hover transition-colors"
          >
            + Nova Lição
          </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-border shadow-sm">
        {lessons.length === 0 ? (
          <div className="text-center py-12 text-muted">
            Nenhuma lição criada ainda.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {lessons.slice(0, 5).map((lesson) => (
              <Link
                key={lesson.id}
                href={`/admin/lessons/${lesson.id}/edit`}
                className="flex items-center justify-between px-6 py-4 hover:bg-surface-hover transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-primary">
                    #{lesson.order}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">
                      {lesson.title}
                    </p>
                    <p className="text-sm text-muted">
                      {getLanguage(lesson.language).label} · {getLevelLabel(lesson.level)}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    lesson.published
                      ? "bg-success-light text-success"
                      : "bg-warning-light text-warning"
                  }`}
                >
                  {lesson.published ? "Publicada" : "Rascunho"}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
