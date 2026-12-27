"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers";
import Navbar from "@/components/layout/navbar";
import VocabularyCard from "@/components/vocabulary-card";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import type { Lesson, LessonLevel, ContentBlock } from "@/types/database";

interface VocabularyItem {
  word: string;
  meaning: string;
  example?: string;
  lessonTitle: string;
  lessonLevel: LessonLevel;
}

export default function VocabularioPage() {
  const { user, loading: authLoading } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [studyMode, setStudyMode] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  useEffect(() => {
    const fetchLessons = async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("lessons")
        .select("*")
        .eq("published", true)
        .order("order", { ascending: true });

      setLessons(data || []);
      setLoading(false);
    };

    fetchLessons();
  }, [user]);

  const vocabularyItems = useMemo(() => {
    const items: VocabularyItem[] = [];

    for (const lesson of lessons) {
      const blocks = lesson.content?.blocks || [];
      for (const block of blocks) {
        if (block.type === "vocabulary") {
          const vocabBlock = block as Extract<
            ContentBlock,
            { type: "vocabulary" }
          >;
          for (const item of vocabBlock.items) {
            items.push({
              word: item.word,
              meaning: item.meaning,
              example: item.example,
              lessonTitle: lesson.title,
              lessonLevel: lesson.level,
            });
          }
        }
      }
    }

    return items;
  }, [lessons]);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return vocabularyItems;
    return vocabularyItems.filter(
      (item) => item.lessonLevel === activeFilter
    );
  }, [vocabularyItems, activeFilter]);

  const uniqueCount = useMemo(() => {
    const words = new Set(vocabularyItems.map((item) => item.word));
    return words.size;
  }, [vocabularyItems]);

  const handleNextCard = useCallback(() => {
    setCurrentCardIndex((prev) =>
      prev < filteredItems.length - 1 ? prev + 1 : 0
    );
  }, [filteredItems.length]);

  const handlePrevCard = useCallback(() => {
    setCurrentCardIndex((prev) =>
      prev > 0 ? prev - 1 : filteredItems.length - 1
    );
  }, [filteredItems.length]);

  const handleResetStudy = useCallback(() => {
    setCurrentCardIndex(0);
  }, []);

  useEffect(() => {
    // Reinicia o cartão atual quando o filtro muda
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentCardIndex(0);
  }, [activeFilter]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64 mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const levelLabels: Record<string, string> = {
    beginner: "Iniciante",
    intermediate: "Intermediário",
    advanced: "Avançado",
  };

  const levelColors: Record<string, string> = {
    beginner: "bg-accent-light text-accent-foreground",
    intermediate: "bg-primary-light text-primary",
    advanced: "bg-warning-light text-warning",
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                Vocabulário
              </h1>
              <p className="text-sm text-muted-foreground">
                {uniqueCount} palavras aprendidas nas lições
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <TabsList>
              <TabsTrigger value="all" onClick={() => setActiveFilter("all")}>
                Todos
              </TabsTrigger>
              <TabsTrigger
                value="beginner"
                onClick={() => setActiveFilter("beginner")}
              >
                Iniciante
              </TabsTrigger>
              <TabsTrigger
                value="intermediate"
                onClick={() => setActiveFilter("intermediate")}
              >
                Intermediário
              </TabsTrigger>
              <TabsTrigger
                value="advanced"
                onClick={() => setActiveFilter("advanced")}
              >
                Avançado
              </TabsTrigger>
            </TabsList>

            <Button
              variant={studyMode ? "default" : "outline"}
              onClick={() => {
                setStudyMode(!studyMode);
                setCurrentCardIndex(0);
              }}
              disabled={filteredItems.length === 0}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              {studyMode ? "Sair do Estudo" : "Modo Estudo"}
            </Button>
          </div>

          <TabsContent value="all">
            {studyMode ? (
              <StudyModeView
                items={filteredItems}
                currentIndex={currentCardIndex}
                onNext={handleNextCard}
                onPrev={handlePrevCard}
                onReset={handleResetStudy}
              />
            ) : (
              <GridView
                items={filteredItems}
                levelLabels={levelLabels}
                levelColors={levelColors}
              />
            )}
          </TabsContent>

          <TabsContent value="beginner">
            {studyMode ? (
              <StudyModeView
                items={filteredItems}
                currentIndex={currentCardIndex}
                onNext={handleNextCard}
                onPrev={handlePrevCard}
                onReset={handleResetStudy}
              />
            ) : (
              <GridView
                items={filteredItems}
                levelLabels={levelLabels}
                levelColors={levelColors}
              />
            )}
          </TabsContent>

          <TabsContent value="intermediate">
            {studyMode ? (
              <StudyModeView
                items={filteredItems}
                currentIndex={currentCardIndex}
                onNext={handleNextCard}
                onPrev={handlePrevCard}
                onReset={handleResetStudy}
              />
            ) : (
              <GridView
                items={filteredItems}
                levelLabels={levelLabels}
                levelColors={levelColors}
              />
            )}
          </TabsContent>

          <TabsContent value="advanced">
            {studyMode ? (
              <StudyModeView
                items={filteredItems}
                currentIndex={currentCardIndex}
                onNext={handleNextCard}
                onPrev={handlePrevCard}
                onReset={handleResetStudy}
              />
            ) : (
              <GridView
                items={filteredItems}
                levelLabels={levelLabels}
                levelColors={levelColors}
              />
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function GridView({
  items,
  levelLabels,
  levelColors,
}: {
  items: VocabularyItem[];
  levelLabels: Record<string, string>;
  levelColors: Record<string, string>;
}) {
  if (items.length === 0) {
    return (
      <Card className="border-0 shadow-sm">
        <CardContent className="p-12 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Nenhum vocabulário encontrado
          </h3>
          <p className="text-sm text-muted-foreground">
            Complete lições para acumular vocabulário.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item, index) => (
        <div key={index} className="space-y-2">
          <VocabularyCard
            word={item.word}
            meaning={item.meaning}
            example={item.example}
          />
          <div className="flex items-center justify-between px-1">
            <span className="text-xs text-muted-foreground truncate">
              {item.lessonTitle}
            </span>
            <Badge
              variant="secondary"
              className={levelColors[item.lessonLevel]}
            >
              {levelLabels[item.lessonLevel]}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

function StudyModeView({
  items,
  currentIndex,
  onNext,
  onPrev,
  onReset,
}: {
  items: VocabularyItem[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
}) {
  if (items.length === 0) {
    return (
      <Card className="border-0 shadow-sm">
        <CardContent className="p-12 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Nenhum vocabulário para estudar
          </h3>
          <p className="text-sm text-muted-foreground">
            Selecione um filtro com vocabulário disponível.
          </p>
        </CardContent>
      </Card>
    );
  }

  const currentItem = items[currentIndex];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Progress */}
      <div className="text-sm text-muted-foreground">
        {currentIndex + 1} / {items.length}
      </div>

      {/* Card */}
      <div className="w-full max-w-sm">
        <VocabularyCard
          word={currentItem.word}
          meaning={currentItem.meaning}
          example={currentItem.example}
          className="min-h-[220px]"
        />
      </div>

      {/* Lesson info */}
      <div className="text-center">
        <span className="text-sm text-muted-foreground">
          Lição: {currentItem.lessonTitle}
        </span>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={onPrev}
          className="h-12 w-12"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <Button variant="ghost" size="icon" onClick={onReset} className="h-12 w-12">
          <RotateCcw className="h-5 w-5" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onNext}
          className="h-12 w-12"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm">
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{
              width: `${((currentIndex + 1) / items.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
