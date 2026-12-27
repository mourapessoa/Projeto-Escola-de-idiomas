"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminTable from "@/components/admin-table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";
import type { Lesson } from "@/types/database";
import { LANGUAGE_LIST, getLanguage } from "@/lib/languages";

export default function AdminLessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchLessons = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("lessons")
      .select("*")
      .order("order", { ascending: true });

    setLessons(data || []);
    setLoading(false);
  };

  useEffect(() => {
    async function load() {
      await fetchLessons();
    }
    load();
  }, []);

  const handleTogglePublish = async (lesson: Lesson) => {
    const supabase = createClient();
    await supabase
      .from("lessons")
      .update({ published: !lesson.published })
      .eq("id", lesson.id);

    fetchLessons();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    const supabase = createClient();
    await supabase.from("lessons").delete().eq("id", deleteId);

    setDeleting(false);
    setDeleteId(null);
    fetchLessons();
  };

  const levelLabels: Record<string, string> = {
    beginner: "Iniciante",
    intermediate: "Intermediário",
    advanced: "Avançado",
  };

  const levelBadgeVariants: Record<string, string> = {
    beginner: "bg-accent-light text-accent-hover",
    intermediate: "bg-primary-light text-primary",
    advanced: "bg-warning-light text-warning",
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-foreground">Gerenciar Lições</h1>
        <Link href="/admin/lessons/new" className="w-full sm:w-auto">
          <Button className="min-h-11 w-full sm:w-auto">+ Nova Lição</Button>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted">Carregando...</div>
      ) : (
        <AdminTable
          data={lessons as unknown as Record<string, unknown>[]}
          searchKey="title"
          searchPlaceholder="Buscar lição..."
          filters={[
            {
              key: "language",
              label: "Idioma",
              options: LANGUAGE_LIST.map((lang) => ({ value: lang.code, label: lang.label })),
            },
            {
              key: "published",
              label: "Status",
              options: [
                { value: "true", label: "Publicada" },
                { value: "false", label: "Rascunho" },
              ],
            },
            {
              key: "level",
              label: "Nível",
              options: [
                { value: "beginner", label: "Iniciante" },
                { value: "intermediate", label: "Intermediário" },
                { value: "advanced", label: "Avançado" },
              ],
            },
          ]}
          columns={[
            { key: "order", label: "#", render: (item) => <span className="font-bold text-primary">#{String(item.order)}</span> },
            { key: "title", label: "Título" },
            { key: "language", label: "Idioma", render: (item) => {
              const lang = getLanguage(String(item.language));
              return <span className={`text-xs font-bold px-2 py-1 rounded-full border whitespace-nowrap ${lang.badgeClass}`}>{lang.label}</span>;
            }},
            { key: "level", label: "Nível", render: (item) => <span className={`text-xs font-medium px-2 py-1 rounded-full ${levelBadgeVariants[String(item.level)] || ""}`}>{levelLabels[String(item.level)] || String(item.level)}</span> },
            { key: "duration", label: "Duração", render: (item) => <span>{String(item.duration)}min</span> },
            { key: "published", label: "Status", render: (item) => (
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${String(item.published) === "true" ? "bg-success-light text-success" : "bg-warning-light text-warning"}`}>
                {String(item.published) === "true" ? "Publicada" : "Rascunho"}
              </span>
            )},
          ]}
          actions={(item) => (
            <div className="flex items-center gap-2 justify-end">
              <button
                onClick={() => handleTogglePublish(item as unknown as Lesson)}
                className="text-xs text-primary hover:underline min-h-11 min-w-11 flex items-center justify-center"
              >
                {String(item.published) === "true" ? "Despublicar" : "Publicar"}
              </button>
              <Link
                href={`/admin/lessons/${String(item.id)}/edit`}
                className="text-xs text-muted hover:underline min-h-11 min-w-11 flex items-center justify-center"
              >
                Editar
              </Link>
              <button
                onClick={() => setDeleteId(String(item.id))}
                className="text-xs text-danger hover:underline min-h-11 min-w-11 flex items-center justify-center"
              >
                Excluir
              </button>
            </div>
          )}
          emptyMessage="Nenhuma lição encontrada."
        />
      )}

      <Dialog open={!!deleteId} onOpenChange={(open) => { if (!open) setDeleteId(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar exclusão</DialogTitle>
          </DialogHeader>
          <p className="text-muted mb-6">
            Tem certeza que deseja excluir esta lição? Esta ação não pode ser
            desfeita.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <Button variant="ghost" onClick={() => setDeleteId(null)} className="min-h-11 w-full sm:w-auto">
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting} className="min-h-11 w-full sm:w-auto">
              {deleting ? "Excluindo..." : "Excluir"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
