"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { InputField } from "@/components/ui/input-field";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import type { Lesson, LessonLevel } from "@/types/database";
import { DEFAULT_LANGUAGE, LANGUAGE_LIST, type LanguageCode } from "@/lib/languages";

export default function EditLessonPage() {
  const router = useRouter();
  const params = useParams();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [level, setLevel] = useState<LessonLevel>("beginner");
  const [duration, setDuration] = useState("15");
  const [order, setOrder] = useState("1");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchLesson = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("lessons")
        .select("*")
        .eq("id", params.id)
        .single();

      if (data) {
        setLesson(data);
        setTitle(data.title);
        setSlug(data.slug);
        setDescription(data.description || "");
        setLanguage((data.language as LanguageCode) || DEFAULT_LANGUAGE);
        setLevel(data.level);
        setDuration(String(data.duration));
        setOrder(String(data.order));
        setContent(JSON.stringify(data.content, null, 2));
        setPublished(data.published);
      }

      setLoading(false);
    };

    fetchLesson();
  }, [params.id]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!title || title.length < 2) {
      newErrors.title = "Título deve ter pelo menos 2 caracteres.";
    }
    if (!slug) {
      newErrors.slug = "Slug é obrigatório.";
    }

    try {
      JSON.parse(content);
    } catch {
      newErrors.content = "Conteúdo deve ser JSON válido.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);

    const supabase = createClient();

    const { error } = await supabase
      .from("lessons")
      .update({
        title,
        slug,
        description: description || null,
        language,
        level,
        content: JSON.parse(content),
        duration: Number(duration),
        order: Number(order),
        published,
      })
      .eq("id", params.id);

    if (error) {
      setErrors({ submit: "Erro ao salvar lição. Tente novamente." });
      setSaving(false);
      return;
    }

    router.push("/admin/lessons");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="text-center py-20">
        <p className="text-muted">Lição não encontrada.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-foreground mb-8">
        Editar Lição
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {errors.submit && (
          <div className="p-3 bg-danger-light text-danger text-sm rounded-lg">
            {errors.submit}
          </div>
        )}

        <InputField
          id="title"
          label="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />

        <InputField
          id="slug"
          label="Slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          error={errors.slug}
        />

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Descrição
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-lg bg-white dark:bg-gray-800 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="language"
              className="block text-sm font-medium text-foreground mb-1.5"
            >
              Idioma ensinado
            </label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-white dark:bg-gray-800 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {LANGUAGE_LIST.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label} ({lang.nativeLabel})
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted">
              A lição é ensinada a partir do português.
            </p>
          </div>

          <div>
            <label
              htmlFor="level"
              className="block text-sm font-medium text-foreground mb-1.5"
            >
              Nível
            </label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value as LessonLevel)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-white dark:bg-gray-800 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="beginner">Iniciante</option>
              <option value="intermediate">Intermediário</option>
              <option value="advanced">Avançado</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            id="duration"
            label="Duração (min)"
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            error={errors.duration}
            min="1"
          />

          <InputField
            id="order"
            label="Ordem"
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            min="1"
          />
        </div>

        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Conteúdo (JSON)
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={15}
            className="w-full px-3 py-2 border border-border rounded-lg bg-white dark:bg-gray-800 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm font-mono"
          />
          {errors.content && (
            <p className="mt-1 text-sm text-danger">{errors.content}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="published"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="rounded border-border text-primary focus:ring-primary"
          />
          <label htmlFor="published" className="text-sm text-foreground">
            Publicada
          </label>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button type="submit" disabled={saving} className="min-h-11 w-full sm:w-auto">
            {saving ? "Salvando..." : "Salvar Alterações"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.push("/admin/lessons")}
            className="min-h-11 w-full sm:w-auto"
          >
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  );
}
