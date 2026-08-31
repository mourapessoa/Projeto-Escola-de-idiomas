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
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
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
  const [selectedLesson, setSelectedLesson] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

    // Enrich assignments with names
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
    loadData();
  }, []);

  async function handleAssign() {
    if (!selectedStudent || !selectedLesson) {
      setError("Selecione um aluno e uma lição.");
      return;
    }

    setError("");
    setSuccess("");

    const db = createClient();

    // Check if already assigned
    const { data: existing } = await db
      .from("student_lessons")
      .select("id")
      .eq("student_id", selectedStudent)
      .eq("lesson_id", selectedLesson)
      .single();

    if (existing) {
      setError("Esta lição já está atribuída a este aluno.");
      return;
    }

    const { error: insertError } = await db.from("student_lessons").insert({
      student_id: selectedStudent,
      lesson_id: selectedLesson,
    });

    if (insertError) {
      setError("Erro ao atribuir lição.");
      return;
    }

    const student = students.find((s) => s.id === selectedStudent);
    const lesson = lessons.find((l) => l.id === selectedLesson);
    setSuccess(`Lição "${lesson?.title}" atribuída para ${student?.name || student?.email}!`);
    setSelectedStudent("");
    setSelectedLesson("");
    loadData();
  }

  async function handleRemove(assignmentId: string) {
    if (!confirm("Remover esta atribuição?")) return;

    const db = createClient();
    await db.from("student_lessons").delete().eq("id", assignmentId);
    loadData();
  }

  async function handleAssignAll(studentId: string) {
    if (!studentId) return;

    setError("");
    setSuccess("");

    const db = createClient();
    let assignedCount = 0;

    for (const lesson of lessons) {
      const { data: existing } = await db
        .from("student_lessons")
        .select("id")
        .eq("student_id", studentId)
        .eq("lesson_id", lesson.id)
        .single();

      if (!existing) {
        await db.from("student_lessons").insert({
          student_id: studentId,
          lesson_id: lesson.id,
        });
        assignedCount++;
      }
    }

    const student = students.find((s) => s.id === studentId);
    setSuccess(`${assignedCount} lições atribuídas para ${student?.name || student?.email}!`);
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
          Escolha quais lições cada aluno poderá ver.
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

      {/* Assign Form */}
      <Card className="border-border bg-surface mb-6">
        <CardContent className="p-5">
          <h2 className="text-lg font-extrabold text-foreground mb-4">Nova Atribuição</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="text-sm font-semibold text-muted mb-1.5 block">Aluno</label>
              <Select value={selectedStudent} onValueChange={(v) => v && setSelectedStudent(v)}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Selecionar aluno..." />
                </SelectTrigger>
                <SelectContent>
                  {students.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name || s.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-semibold text-muted mb-1.5 block">Lição</label>
              <Select value={selectedLesson} onValueChange={(v) => v && setSelectedLesson(v)}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Selecionar lição..." />
                </SelectTrigger>
                <SelectContent>
                  {lessons.map((l) => (
                    <SelectItem key={l.id} value={l.id}>
                      {l.title} ({l.level})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleAssign}
              className="h-12 text-base font-bold bg-primary hover:bg-primary-hover"
            >
              <Plus className="h-5 w-5 mr-2" />
              Atribuir
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Assign All Button */}
      <Card className="border-border bg-surface mb-6">
        <CardContent className="p-5">
          <h2 className="text-lg font-extrabold text-foreground mb-4">Atribuir Todas as Lições</h2>
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <label className="text-sm font-semibold text-muted mb-1.5 block">Aluno</label>
              <Select onValueChange={(v) => v && handleAssignAll(v as string)}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Selecionar aluno..." />
                </SelectTrigger>
                <SelectContent>
                  {students.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name || s.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" className="h-12 text-base font-bold border-border">
              <BookOpen className="h-5 w-5 mr-2" />
              Atribuir Todas ({lessons.length})
            </Button>
          </div>
        </CardContent>
      </Card>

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
