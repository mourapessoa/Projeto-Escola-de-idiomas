"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface VocabularyCardProps {
  word: string;
  meaning: string;
  example?: string;
  className?: string;
}

export default function VocabularyCard({
  word,
  meaning,
  example,
  className,
}: VocabularyCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={cn("cursor-pointer", className)}
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={cn(
          "relative w-full min-h-[180px] transition-transform duration-500 [transform-style:preserve-3d]",
          flipped && "[transform:rotateY(180deg)]"
        )}
      >
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-xl border border-border bg-white shadow-sm flex flex-col items-center justify-center p-6">
          <span className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
            Toque para ver
          </span>
          <span className="text-2xl font-bold text-primary text-center">
            {word}
          </span>
        </div>

        {/* Back */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-xl border border-primary/30 bg-primary-light/30 shadow-sm flex flex-col items-center justify-center p-6">
          <span className="text-xl font-bold text-foreground text-center mb-1">
            {word}
          </span>
          <span className="text-base text-muted text-center mb-3">
            {meaning}
          </span>
          {example && (
            <span className="text-sm text-muted-foreground italic text-center">
              &quot;{example}&quot;
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
