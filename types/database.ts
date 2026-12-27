import type { LanguageCode } from "@/lib/languages";

export type { LanguageCode };

export type UserRole = "student" | "admin";

export type LessonLevel = "beginner" | "intermediate" | "advanced";

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  /** Idioma que o aluno está estudando (padrão: inglês) */
  learning_language: LanguageCode;
  total_xp: number;
  streak: number;
  last_active_date: string | null;
  level: number;
  created_at: string;
  updated_at: string;
}

export interface Lesson {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  level: LessonLevel;
  /** Idioma ensinado pela lição (sempre a partir do português) */
  language: LanguageCode;
  content: LessonContent;
  order: number;
  duration: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface LessonProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  progress: number;
  completed: boolean;
  completed_at: string | null;
  xp_earned: number;
  created_at: string;
  updated_at: string;
}

export interface VocabularyItem {
  /** Palavra ou expressão no idioma estudado */
  word: string;
  /** Tradução em português */
  meaning: string;
  /** Frase de exemplo no idioma estudado (de preferência contendo `word`) */
  example?: string;
  /** Romanização opcional — pinyin para mandarim (ex.: "nǐ hǎo") */
  romanization?: string;
  /** Romanização opcional da frase de exemplo (pinyin com tons) */
  exampleRomanization?: string;
}

export type ContentBlock =
  | { type: "heading"; level: 1 | 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "vocabulary"; items: VocabularyItem[] }
  | {
      type: "example";
      /** Frase no idioma estudado */
      target?: string;
      /** Romanização opcional da frase (ex.: pinyin com tons) */
      targetRomanization?: string;
      /** Compatibilidade com lições antigas de inglês */
      english?: string;
      /** Tradução em português */
      portuguese: string;
    }
  | { type: "exercise"; question: string; options: string[]; correct: number }
  | { type: "image"; src: string; alt: string }
  | { type: "audio"; src: string; label?: string }
  | { type: "video"; src: string; label?: string };

export interface LessonContent {
  objective?: string;
  blocks: ContentBlock[];
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id" | "created_at" | "updated_at">>;
      };
      lessons: {
        Row: Lesson;
        Insert: Omit<Lesson, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Lesson, "id" | "created_at" | "updated_at">>;
      };
      lesson_progress: {
        Row: LessonProgress;
        Insert: Omit<LessonProgress, "id" | "created_at" | "updated_at">;
        Update: Partial<
          Omit<LessonProgress, "id" | "created_at" | "updated_at">
        >;
      };
    };
  };
}
