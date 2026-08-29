export type UserRole = "student" | "admin";

export type LessonLevel = "beginner" | "intermediate" | "advanced";

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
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

export type ContentBlock =
  | { type: "heading"; level: 1 | 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "vocabulary"; items: { word: string; meaning: string; example?: string }[] }
  | { type: "example"; english: string; portuguese: string }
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
