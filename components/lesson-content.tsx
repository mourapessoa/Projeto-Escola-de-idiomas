import type { LessonContent, ContentBlock } from "@/types/database";

interface LessonContentProps {
  content: LessonContent;
}

function HeadingBlock({ block }: { block: Extract<ContentBlock, { type: "heading" }> }) {
  const Tag = `h${block.level}` as "h1" | "h2" | "h3";
  const sizes = { 1: "text-2xl", 2: "text-xl", 3: "text-lg" };
  return (
    <Tag className={`${sizes[block.level]} font-bold text-foreground mt-6 mb-3`}>
      {block.text}
    </Tag>
  );
}

function ParagraphBlock({ block }: { block: Extract<ContentBlock, { type: "paragraph" }> }) {
  return <p className="text-foreground leading-relaxed mb-4">{block.text}</p>;
}

function ListBlock({ block }: { block: Extract<ContentBlock, { type: "list" }> }) {
  const Tag = block.ordered ? "ol" : "ul";
  const style = block.ordered ? "list-decimal" : "list-disc";
  return (
    <Tag className={`${style} pl-6 mb-4 space-y-1`}>
      {block.items.map((item, i) => (
        <li key={i} className="text-foreground leading-relaxed">
          {item}
        </li>
      ))}
    </Tag>
  );
}

function VocabularyBlock({ block }: { block: Extract<ContentBlock, { type: "vocabulary" }> }) {
  return (
    <div className="mb-6">
      <h4 className="text-base font-semibold text-foreground mb-3">📝 Vocabulário</h4>
      <div className="space-y-2">
        {block.items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 p-3 bg-accent-light/50 rounded-lg"
          >
            <span className="font-semibold text-primary">{item.word}</span>
            <span className="text-muted">—</span>
            <span className="text-foreground">{item.meaning}</span>
            {item.example && (
              <span className="text-sm text-muted italic ml-0 sm:ml-2">
                &quot;{item.example}&quot;
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExampleBlock({ block }: { block: Extract<ContentBlock, { type: "example" }> }) {
  return (
    <div className="mb-4 p-4 bg-primary-light/50 rounded-lg border-l-4 border-primary">
      <p className="text-foreground font-medium">{block.target ?? block.english}</p>
      {block.targetRomanization && (
        <p className="text-accent-foreground text-sm font-semibold mt-0.5">
          {block.targetRomanization}
        </p>
      )}
      <p className="text-muted text-sm mt-1">{block.portuguese}</p>
    </div>
  );
}

function ExerciseBlock({ block }: { block: Extract<ContentBlock, { type: "exercise" }> }) {
  return (
    <div className="mb-6 p-4 bg-surface rounded-lg border border-border">
      <p className="text-foreground font-medium mb-3">{block.question}</p>
      <div className="space-y-2">
        {block.options.map((option, i) => (
          <label
            key={i}
            className="flex items-center gap-3 p-2 rounded hover:bg-surface-hover cursor-pointer"
          >
            <input
              type="radio"
              name={`exercise-${block.question}`}
              className="text-primary focus:ring-primary"
              readOnly
            />
            <span className="text-sm text-foreground">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default function LessonContentRenderer({ content }: LessonContentProps) {
  return (
    <div className="prose prose-gray dark:prose-invert max-w-none">
      {content.objective && (
        <div className="mb-6 p-4 bg-accent-light/50 rounded-lg">
          <h4 className="text-sm font-semibold text-accent-hover mb-1">🎯 Objetivo</h4>
          <p className="text-foreground">{content.objective}</p>
        </div>
      )}

      {content.blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return <HeadingBlock key={i} block={block} />;
          case "paragraph":
            return <ParagraphBlock key={i} block={block} />;
          case "list":
            return <ListBlock key={i} block={block} />;
          case "vocabulary":
            return <VocabularyBlock key={i} block={block} />;
          case "example":
            return <ExampleBlock key={i} block={block} />;
          case "exercise":
            return <ExerciseBlock key={i} block={block} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
