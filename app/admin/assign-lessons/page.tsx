"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  GraduationCap,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Check,
} from "lucide-react";

interface Student {
  id: string;
  name: string;
  email: string;
}

interface Lesson {
  id: string;
  title: string;
  level: string;
}

interface Assignment {
  id: string;
  student_id: string;
  lesson_id: string;
  student_name?: string;
  lesson_title?: string;
}

export default function AssignLessonsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [selectedLessons, setSelectedLessons] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadData() {
    const db = createClient();

    const { data: studentsData } = await db
      .from("profiles")
      .select("id, name, email")
      .eq("role", "student")
      .order("name");

    const { data: lessonsData } = await db
      .from("lessons")
      .select("id, title, level")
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

  function selectAll() {
    setSelectedLessons(new Set(lessons.map((l) => l.id)));
  }

  function deselectAll() {
    setSelectedLessons(new Set());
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

    const lessonNames = lessons
      .filter((l) => selectedLessons.has(l.id))
      .map((l) => l.title);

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
          Selecione o aluno e marque as lições que ele poderá ver.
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
          <Select value={selectedStudent} onValueChange={(v) => v && setSelectedStudent(v)}>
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
        </CardContent>
      </Card>

      {/* Lesson Checkboxes */}
      {selectedStudent && (
        <Card className="border-border bg-surface mb-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-foreground">
                Lições ({selectedLessons.size}/{lessons.length} selecionadas)
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={selectAll} className="text-xs h-8 border-border">
                  Marcar Todas
                </Button>
                <Button variant="outline" size="sm" onClick={deselectAll} className="text-xs h-8 border-border">
                  Desmarcar
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {lessons.map((lesson) => {
                const isChecked = selectedLessons.has(lesson.id);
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
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-bold text-foreground truncate">{lesson.title}</p>
                      <p className="text-xs text-muted">{lesson.level}</p>
                    </div>
                  </button>
                );
              })}
            </div>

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
              {assignments.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-background border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary-light flex items-center justify-center">
                      <GraduationCap className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {a.student_name}
                      </p>
                      <p className="text-xs text-muted">
                        {a.lesson_title}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted hover:text-danger"
                    onClick={() => handleRemove(a.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
