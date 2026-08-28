import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
    not_started: { label: "Não iniciada", variant: "secondary" as const },
    in_progress: { label: "Em progresso", variant: "outline" as const },
    completed: { label: "Concluída", variant: "default" as const },
  };

  const statusColors = {
    not_started: "",
    in_progress: "bg-warning-light text-warning",
    completed: "bg-success-light text-success",
  };

  const levelLabels = {
    beginner: "Iniciante",
    intermediate: "Intermediário",
    advanced: "Avançado",
  };

  const levelVariants = {
    beginner: "secondary" as const,
    intermediate: "outline" as const,
    advanced: "outline" as const,
  };

  const levelColors = {
    beginner: "bg-accent-light text-accent-foreground",
    intermediate: "bg-primary-light text-primary",
    advanced: "bg-warning-light text-warning",
  };

  return (
    <Link href={`/lessons/${lesson.id}`}>
      <div className="bg-white dark:bg-gray-900 border border-border rounded-xl p-5 hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-primary">
              #{lesson.order}
            </span>
            <Badge variant={levelVariants[lesson.level]} className={levelColors[lesson.level]}>{levelLabels[lesson.level]}</Badge>
          </div>
          <Badge variant={statusLabels[status].variant} className={statusColors[status]}>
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
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Progresso</span>
              <span className="font-medium text-foreground">{progress.progress}%</span>
            </div>
            <Progress value={progress.progress} className="h-1.5" />
          </div>
        )}
      </div>
    </Link>
  );
}
