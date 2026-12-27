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
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_LIST,
  LEVEL_LABELS,
  getLanguage,
  type LanguageCode,
} from "@/lib/languages";

type LanguageFilter = LanguageCode | "all";

interface VocabularyItem {
  word: string;
  meaning: string;
  example?: string;
  romanization?: string;
  language: LanguageCode;
  lessonTitle: string;
  lessonLevel: LessonLevel;
}

const pillBase =
  "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition-all";
const pillActive = "border-primary bg-primary-light text-foreground";
const pillInactive =
  "border-border bg-background text-muted hover:border-primary/40 hover:text-foreground";

export default function VocabularioPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  // null = usa o idioma preferido do perfil (definido no cadastro/dashboard)
  const [languageFilter, setLanguageFilter] = useState<LanguageFilter | null>(null);
  const [studyMode, setStudyMode] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const effectiveLanguage: LanguageFilter =
    languageFilter ?? profile?.learning_language ?? DEFAULT_LANGUAGE;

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
              romanization: item.romanization,
              language: lesson.language ?? DEFAULT_LANGUAGE,
              lessonTitle: lesson.title,
              lessonLevel: lesson.level,
            });
          }
        }
      }
    }

    return items;
  }, [lessons]);

  const countsByLanguage = useMemo(() => {
    const counts: Partial<Record<LanguageCode, number>> = {};
    const seen: Record<string, Set<string>> = {};
    for (const item of vocabularyItems) {
      const set = (seen[item.language] ??= new Set());
      set.add(item.word);
    }
    for (const [code, words] of Object.entries(seen)) {
      counts[code as LanguageCode] = words.size;
    }
    return counts;
  }, [vocabularyItems]);

  const languageItems = useMemo(() => {
    if (effectiveLanguage === "all") return vocabularyItems;
    return vocabularyItems.filter((item) => item.language === effectiveLanguage);
  }, [vocabularyItems, effectiveLanguage]);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return languageItems;
    return languageItems.filter(
      (item) => item.lessonLevel === activeFilter
    );
  }, [languageItems, activeFilter]);

  const uniqueCount = useMemo(() => {
    const words = new Set(languageItems.map((item) => item.word));
    return words.size;
  }, [languageItems]);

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
  }, [activeFilter, effectiveLanguage]);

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

  const levelLabels: Record<string, string> = LEVEL_LABELS;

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
                {uniqueCount} {uniqueCount === 1 ? "palavra" : "palavras"}{" "}
                {effectiveLanguage === "all"
                  ? "no vocabulário"
                  : `em ${getLanguage(effectiveLanguage).label.toLowerCase()}`}
              </p>
            </div>
          </div>
        </div>

        {/* Language filter */}
        <div className="mb-5">
          <p className="text-sm font-semibold text-muted-foreground mb-2">Idioma</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por idioma">
            <button
              type="button"
              aria-pressed={effectiveLanguage === "all"}
              onClick={() => setLanguageFilter("all")}
              className={`${pillBase} ${effectiveLanguage === "all" ? pillActive : pillInactive}`}
            >
              Todos
            </button>
            {LANGUAGE_LIST.map((lang) => {
              const active = effectiveLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  aria-pressed={active}
                  title={lang.nativeLabel}
                  onClick={() => setLanguageFilter(lang.code)}
                  className={`${pillBase} ${active ? pillActive : pillInactive}`}
                >
                  <span
                    className={`h-5 min-w-7 px-1 rounded border text-[10px] font-extrabold flex items-center justify-center ${lang.badgeClass}`}
                  >
                    {lang.badge}
                  </span>
                  {lang.label}
                  <span className="text-xs font-semibold opacity-70">
                    {countsByLanguage[lang.code] ?? 0}
                  </span>
                </button>
              );
            })}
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
      {items.map((item, index) => {
        const lang = getLanguage(item.language);
        return (
          <div key={index} className="space-y-2">
            <VocabularyCard
              word={item.word}
              meaning={item.meaning}
              example={item.example}
              romanization={item.romanization}
            />
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-xs text-muted-foreground truncate">
                {item.lessonTitle}
              </span>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <Badge
                  variant="secondary"
                  className={`text-[10px] font-bold px-1.5 border ${lang.badgeClass}`}
                >
                  {lang.badge}
                </Badge>
                <Badge
                  variant="secondary"
                  className={levelColors[item.lessonLevel]}
                >
                  {levelLabels[item.lessonLevel]}
                </Badge>
              </div>
            </div>
          </div>
        );
      })}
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
          romanization={currentItem.romanization}
          className="min-h-[220px]"
        />
      </div>

      {/* Lesson info */}
      <div className="flex items-center gap-2 text-center">
        <span className="text-sm text-muted-foreground">
          Lição: {currentItem.lessonTitle}
        </span>
        <Badge
          variant="secondary"
          className={`text-[10px] font-bold px-1.5 border ${getLanguage(currentItem.language).badgeClass}`}
        >
          {getLanguage(currentItem.language).badge}
        </Badge>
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
