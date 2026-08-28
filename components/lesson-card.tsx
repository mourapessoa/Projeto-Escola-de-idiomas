import Link from "next/link";
import Badge from "@/components/ui/badge";
import ProgressBar from "@/components/ui/progress-bar";
import { formatDuration } from "@/lib/utils";
import type { Lesson, LessonProgress } from "@/types/database";

interface LessonCardProps {
  lesson: Lesson;
  progress?: LessonProgress | null;
}

export default function LessonCard({ lesson, progress }: LessonCardProps) {
  const status = progress
    ? progress.completed
      ? "completed"
      : "in_progress"
    : "not_started";

  const statusLabels = {
    not_started: { label: "Não iniciada", variant: "default" as const },
    in_progress: { label: "Em progresso", variant: "warning" as const },
    completed: { label: "Concluída", variant: "success" as const },
  };

  const levelLabels = {
    beginner: "Iniciante",
    intermediate: "Intermediário",
    advanced: "Avançado",
  };

  const levelVariants = {
    beginner: "accent" as const,
    intermediate: "info" as const,
    advanced: "warning" as const,
  };

  return (
    <Link href={`/lessons/${lesson.id}`}>
      <div className="bg-white dark:bg-gray-900 border border-border rounded-xl p-5 hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-primary">
              #{lesson.order}
            </span>
            <Badge variant={levelVariants[lesson.level]}>{levelLabels[lesson.level]}</Badge>
          </div>
          <Badge variant={statusLabels[status].variant}>
            {statusLabels[status].label}
          </Badge>
        </div>

        <h3 className="text-base font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
          {lesson.title}
        </h3>

        {lesson.description && (
          <p className="text-sm text-muted mb-3 line-clamp-2">
            {lesson.description}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-muted mb-3">
          <span>⏱ {formatDuration(lesson.duration)}</span>
        </div>

        {progress && (
          <ProgressBar
            value={progress.progress}
            size="sm"
            showLabel
          />
        )}
      </div>
    </Link>
  );
}
