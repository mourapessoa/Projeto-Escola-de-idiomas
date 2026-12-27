"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  GraduationCap,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Check,
} from "lucide-react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_LIST,
  getLanguage,
  getLevelLabel,
  isLanguageCode,
  type LanguageCode,
} from "@/lib/languages";

interface Student {
  id: string;
  name: string;
  email: string;
  learning_language: LanguageCode | null;
}

interface Lesson {
  id: string;
  title: string;
  level: string;
  language: LanguageCode;
}

interface Assignment {
  id: string;
  student_id: string;
  lesson_id: string;
  student_name?: string;
  lesson_title?: string;
  lesson_language?: LanguageCode | null;
}

type LanguageFilter = LanguageCode | "all";

const pillBase =
  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-all";
const pillActive = "border-primary bg-primary-light text-foreground";
const pillInactive =
  "border-border bg-background text-muted hover:border-primary/40 hover:text-foreground";

export default function AssignLessonsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [selectedLessons, setSelectedLessons] = useState<Set<string>>(new Set());
  const [languageFilter, setLanguageFilter] = useState<LanguageFilter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadData() {
    const db = createClient();

    const { data: studentsData } = await db
      .from("profiles")
      .select("id, name, email, learning_language")
      .eq("role", "student")
      .order("name");

    const { data: lessonsData } = await db
      .from("lessons")
      .select("id, title, level, language")
      .eq("published", true)
      .order("order");

    const { data: assignmentsData } = await db
      .from("student_lessons")
      .select("*");

    setStudents(studentsData || []);
    setLessons(lessonsData || []);

    if (assignmentsData) {
      const enriched = assignmentsData.map((a) => {
        const student = studentsData?.find((s) => s.id === a.student_id);
        const lesson = lessonsData?.find((l) => l.id === a.lesson_id);
        return {
          ...a,
          student_name: student?.name || student?.email || "Desconhecido",
          lesson_title: lesson?.title || "Desconhecida",
          lesson_language: lesson?.language ?? null,
        };
      });
      setAssignments(enriched);
    }

    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial assíncrona de alunos/lições
    loadData();
  }, []);

  // Update selected lessons when student changes
  useEffect(() => {
    if (!selectedStudent) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- seleção derivada do aluno escolhido
      setSelectedLessons(new Set());
      return;
    }
    const assigned = new Set(
      assignments
        .filter((a) => a.student_id === selectedStudent)
        .map((a) => a.lesson_id)
    );
    setSelectedLessons(assigned);
  }, [selectedStudent, assignments]);

  const selectedStudentInfo = students.find((s) => s.id === selectedStudent);
  const visibleLessons =
    languageFilter === "all"
      ? lessons
      : lessons.filter((lesson) => (lesson.language ?? DEFAULT_LANGUAGE) === languageFilter);

  function toggleLesson(lessonId: string) {
    setSelectedLessons((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) {
        next.delete(lessonId);
      } else {
        next.add(lessonId);
      }
      return next;
    });
  }

  function selectAllVisible() {
    setSelectedLessons((prev) => {
      const next = new Set(prev);
      for (const lesson of visibleLessons) next.add(lesson.id);
      return next;
    });
  }

  function deselectAllVisible() {
    setSelectedLessons((prev) => {
      const next = new Set(prev);
      for (const lesson of visibleLessons) next.delete(lesson.id);
      return next;
    });
  }

  async function handleSave() {
    if (!selectedStudent) {
      setError("Selecione um aluno.");
      return;
    }

    setError("");
    setSuccess("");
    setSaving(true);

    const db = createClient();
    const student = students.find((s) => s.id === selectedStudent);

    // Get current assignments for this student
    const { data: currentAssignments } = await db
      .from("student_lessons")
      .select("id, lesson_id")
      .eq("student_id", selectedStudent);

    const current = currentAssignments || [];
    const currentLessonIds = new Set(current.map((a) => a.lesson_id));

    // Lessons to add (in selected but not in current)
    const toAdd = Array.from(selectedLessons).filter((id) => !currentLessonIds.has(id));
    // Lessons to remove (in current but not in selected)
    const toRemove = current.filter((a) => !selectedLessons.has(a.lesson_id));

    // Add new assignments
    for (const lessonId of toAdd) {
      await db.from("student_lessons").insert({
        student_id: selectedStudent,
        lesson_id: lessonId,
      });
    }

    // Remove unselected assignments
    for (const assignment of toRemove) {
      await db.from("student_lessons").delete().eq("id", assignment.id);
    }

    setSuccess(
      `${toAdd.length} lição(ões) atribuída(s) e ${toRemove.length} removida(s) para ${student?.name || student?.email}.`
    );
    setSaving(false);
    loadData();
  }

  async function handleRemove(assignmentId: string) {
    const db = createClient();
    await db.from("student_lessons").delete().eq("id", assignmentId);
    loadData();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-base text-muted">Carregando...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-foreground">
          Atribuir Lições
        </h1>
        <p className="text-base text-muted mt-1">
          Selecione o aluno e marque as lições que ele poderá ver. Alunos também podem estudar qualquer lição publicada do idioma que escolheram; as lições atribuídas aparecem com destaque no dashboard.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-base text-danger bg-danger-light rounded-lg p-3 mb-4">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 text-base text-success bg-success-light rounded-lg p-3 mb-4">
          <CheckCircle2 className="h-4 w-4" />
          {success}
        </div>
      )}

      {/* Student Selector */}
      <Card className="border-border bg-surface mb-6">
        <CardContent className="p-5">
          <h2 className="text-lg font-extrabold text-foreground mb-4">Selecionar Aluno</h2>
          <Select
            value={selectedStudent}
            onValueChange={(v) => {
              if (!v) return;
              setSelectedStudent(v);
              const student = students.find((s) => s.id === v);
              const lang = student?.learning_language;
              setLanguageFilter(isLanguageCode(lang) ? lang : "all");
            }}
          >
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Escolher aluno..." />
            </SelectTrigger>
            <SelectContent>
              {students.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name || s.email}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedStudentInfo && (
            <p className="mt-3 text-sm text-muted">
              Idioma em estudo do aluno:{" "}
              <span className="font-bold text-foreground">
                {getLanguage(selectedStudentInfo.learning_language).label}
              </span>{" "}
              <span className="text-xs">
                ({getLanguage(selectedStudentInfo.learning_language).nativeLabel})
              </span>
            </p>
          )}
        </CardContent>
      </Card>

      {/* Lesson Checkboxes */}
      {selectedStudent && (
        <Card className="border-border bg-surface mb-6">
          <CardContent className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-lg font-extrabold text-foreground">
                Lições ({selectedLessons.size}/{lessons.length} selecionadas)
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={selectAllVisible} className="text-xs h-8 border-border">
                  Marcar exibidas
                </Button>
                <Button variant="outline" size="sm" onClick={deselectAllVisible} className="text-xs h-8 border-border">
                  Desmarcar exibidas
                </Button>
              </div>
            </div>

            {/* Language filter */}
            <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filtrar lições por idioma">
              <button
                type="button"
                aria-pressed={languageFilter === "all"}
                onClick={() => setLanguageFilter("all")}
                className={`${pillBase} ${languageFilter === "all" ? pillActive : pillInactive}`}
              >
                Todos
              </button>
              {LANGUAGE_LIST.map((lang) => {
                const active = languageFilter === lang.code;
                const count = lessons.filter((l) => l.language === lang.code).length;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    aria-pressed={active}
                    title={lang.nativeLabel}
                    onClick={() => setLanguageFilter(lang.code)}
                    className={`${pillBase} ${active ? pillActive : pillInactive}`}
                  >
                    <span className={`h-5 min-w-7 px-1 rounded border text-[10px] font-extrabold flex items-center justify-center ${lang.badgeClass}`}>
                      {lang.badge}
                    </span>
                    {lang.label}
                    <span className="opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>

            {visibleLessons.length === 0 ? (
              <p className="text-base text-muted py-4 text-center">
                {languageFilter === "all"
                  ? "Nenhuma lição publicada disponível."
                  : `Nenhuma lição publicada em ${getLanguage(languageFilter).label.toLowerCase()}.`}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {visibleLessons.map((lesson) => {
                  const isChecked = selectedLessons.has(lesson.id);
                  const lang = getLanguage(lesson.language);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => toggleLesson(lesson.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                        isChecked
                          ? "border-primary bg-primary-light"
                          : "border-border bg-background hover:border-primary/30"
                      }`}
                    >
                      <div
                        className={`h-6 w-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          isChecked
                            ? "bg-primary border-primary"
                            : "border-border bg-background"
                        }`}
                      >
                        {isChecked && <Check className="h-4 w-4 text-white" />}
                      </div>
                      <span
                        className={`h-8 min-w-9 px-1.5 rounded-lg border text-[11px] font-extrabold flex items-center justify-center flex-shrink-0 ${lang.badgeClass}`}
                      >
                        {lang.badge}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-bold text-foreground truncate">{lesson.title}</p>
                        <p className="text-xs text-muted">
                          {lang.label} · {getLevelLabel(lesson.level)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <Button
              onClick={handleSave}
              disabled={saving}
              className="w-full h-12 mt-4 text-base font-bold bg-primary hover:bg-primary-hover"
            >
              {saving ? "Salvando..." : "Salvar Alterações"}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Current Assignments */}
      <Card className="border-border bg-surface">
        <CardContent className="p-5">
          <h2 className="text-lg font-extrabold text-foreground mb-4">
            Atribuições Atuais ({assignments.length})
          </h2>
          {assignments.length === 0 ? (
            <p className="text-base text-muted py-4 text-center">
              Nenhuma atribuição realizada ainda.
            </p>
          ) : (
            <div className="space-y-2">
              {assignments.map((a) => {
                const lang = getLanguage(a.lesson_language);
                return (
                  <div
                    key={a.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-background border border-border"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="h-4 w-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground truncate">
                          {a.student_name}
                        </p>
                        <p className="text-xs text-muted flex items-center gap-1.5">
                          <span className={`px-1.5 rounded border text-[10px] font-extrabold ${lang.badgeClass}`}>
                            {lang.badge}
                          </span>
                          <span className="truncate">{a.lesson_title}</span>
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted hover:text-danger flex-shrink-0"
                      onClick={() => handleRemove(a.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
