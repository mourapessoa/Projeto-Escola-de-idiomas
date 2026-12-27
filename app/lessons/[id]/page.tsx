"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers";
import LessonGame from "@/components/game/lesson-game";
import Spinner from "@/components/ui/spinner";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { LanguageCode } from "@/lib/languages";

interface LessonData {
  id: string;
  title: string;
  level: string;
  description: string | null;
  language: LanguageCode;
  content: { objective?: string; blocks: Array<{ type: string; [key: string]: unknown }> };
}

export default function LessonPage() {
  const params = useParams();
  const { user } = useAuth();
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("lessons")
        .select("id, title, level, description, language, content")
        .eq("id", params.id)
        .eq("published", true)
        .single();

      setLesson(data);
      setLoading(false);
    };

    fetchData();
  }, [user, params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Lição não encontrada</h1>
          <p className="text-muted mb-4">Esta lição não existe ou não está disponível.</p>
          <Link href="/dashboard">
            <Button className="bg-primary hover:bg-primary-hover">Voltar ao Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return <LessonGame lesson={lesson} />;
}
