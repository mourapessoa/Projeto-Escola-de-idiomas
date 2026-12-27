"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Lightbulb, Volume2 } from "lucide-react";
import { getLanguage } from "@/lib/languages";
import { speakText } from "@/lib/speech";

interface VocabularyItemBlock {
  word: string;
  meaning: string;
  example?: string;
  romanization?: string;
  exampleRomanization?: string;
}

interface ExampleData {
  target?: string;
  /** Romanização opcional da frase (ex.: pinyin com tons) */
  targetRomanization?: string;
  /** Compatibilidade com lições antigas de inglês */
  english?: string;
  portuguese: string;
}

interface Props {
  title: string;
  description?: string | null;
  language?: string;
  content: {
    objective?: string;
    blocks: Array<{ type: string; [key: string]: unknown }>;
  };
  onContinue: () => void;
}

function HeadingBlock({ block }: { block: { text: string } }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        <BookOpen className="h-4 w-4 text-primary" />
      </div>
      <h3 className="text-lg font-extrabold text-foreground">{block.text}</h3>
    </div>
  );
}

function ParagraphBlock({ block }: { block: { text: string } }) {
  return (
    <p className="text-base text-muted leading-relaxed pl-11">{block.text}</p>
  );
}

function SpeakButton({ text, lang, label }: { text: string; lang: string; label: string }) {
  return (
    <button
      type="button"
      onClick={() => speakText(text, lang)}
      aria-label={label}
      title={label}
      className="flex-shrink-0 h-9 w-9 rounded-lg bg-background border border-border flex items-center justify-center text-primary hover:bg-primary-light transition-colors"
    >
      <Volume2 className="h-4 w-4" />
    </button>
  );
}

function VocabularyBlock({
  block,
  speechLang,
  languageLabel,
}: {
  block: { items: VocabularyItemBlock[] };
  speechLang: string;
  languageLabel: string;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-11">
      {block.items.map((item, i) => (
        <div
          key={i}
          className="bg-surface border border-border rounded-xl p-4 hover:border-primary/30 transition-colors"
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="min-w-0">
              <p className="text-lg font-extrabold text-primary break-words">{item.word}</p>
              {item.romanization && (
                <p className="text-sm font-semibold text-accent-hover">{item.romanization}</p>
              )}
            </div>
            <SpeakButton
              text={item.word}
              lang={speechLang}
              label={`Ouvir "${item.word}" em ${languageLabel.toLowerCase()}`}
            />
          </div>
          <p className="text-sm text-muted mb-2">{item.meaning}</p>
          {item.example && (
            <div className="bg-background rounded-lg px-3 py-2 border border-border">
              <p className="text-sm text-foreground italic">{item.example}</p>
              {item.exampleRomanization && (
                <p className="text-xs text-accent-hover mt-1">{item.exampleRomanization}</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function ExampleBlock({
  block,
  speechLang,
  languageLabel,
}: {
  block: ExampleData;
  speechLang: string;
  languageLabel: string;
}) {
  const target = block.target ?? block.english ?? "";
  return (
    <div className="pl-11">
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-primary/5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              {languageLabel}
            </span>
            <button
              type="button"
              onClick={() => speakText(target, speechLang)}
              aria-label={`Ouvir exemplo em ${languageLabel.toLowerCase()}`}
              title="Ouvir exemplo"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-primary hover:bg-primary-light transition-colors"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>
          <p className="text-base text-foreground font-semibold mt-1 whitespace-pre-line">
            {target}
          </p>
          {block.targetRomanization && (
            <p className="text-sm font-semibold text-accent-hover mt-1 whitespace-pre-line">
              {block.targetRomanization}
            </p>
          )}
        </div>
        <div className="px-4 py-3 bg-surface">
          <span className="text-xs font-bold text-muted uppercase tracking-wider">Português</span>
          <p className="text-base text-muted mt-1 whitespace-pre-line">{block.portuguese}</p>
        </div>
      </div>
    </div>
  );
}

function ListBlock({ block }: { block: { items: string[]; ordered?: boolean } }) {
  return (
    <div className="pl-11 space-y-2">
      {block.items.map((item, i) => (
        <div key={i} className="flex items-start gap-3">
          <span className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
            {block.ordered ? i + 1 : "\u2022"}
          </span>
          <p className="text-base text-foreground">{item}</p>
        </div>
      ))}
    </div>
  );
}

export default function LessonTeach({ title, description, language, content, onContinue }: Props) {
  const lang = getLanguage(language);
  const blocks = content.blocks;
  const isTip = (block: { type: string; [key: string]: unknown }) =>
    block.type === "paragraph" &&
    String((block as { text?: string }).text ?? "").toLowerCase().includes("dica:");
  const tipBlocks = blocks.filter(isTip);
  const mainBlocks = blocks.filter((block) => !isTip(block));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="max-w-2xl mx-auto px-4 py-8 w-full flex-1">
        <div className="mb-8">
          <Badge variant="secondary" className="mb-3 text-sm font-semibold bg-surface border-border text-primary">
            Aprenda {lang.label.toLowerCase()}
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2">{title}</h1>
          {description && <p className="text-base text-muted">{description}</p>}
        </div>

        <div className="space-y-6 mb-10">
          {mainBlocks.map((block, i) => {
            switch (block.type) {
              case "heading":
                return <HeadingBlock key={i} block={block as unknown as { text: string }} />;
              case "paragraph":
                return <ParagraphBlock key={i} block={block as unknown as { text: string }} />;
              case "vocabulary":
                return (
                  <VocabularyBlock
                    key={i}
                    block={block as unknown as { items: VocabularyItemBlock[] }}
                    speechLang={lang.speechLang}
                    languageLabel={lang.label}
                  />
                );
              case "example":
                return (
                  <ExampleBlock
                    key={i}
                    block={block as unknown as ExampleData}
                    speechLang={lang.speechLang}
                    languageLabel={lang.label}
                  />
                );
              case "list":
                return (
                  <ListBlock
                    key={i}
                    block={block as unknown as { items: string[]; ordered?: boolean }}
                  />
                );
              default:
                return null;
            }
          })}

          {tipBlocks.map((block, i) => (
            <div key={`tip-${i}`} className="pl-11">
              <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 flex items-start gap-3">
                <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{((block as unknown as { text: string }).text)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="sticky bottom-0 bg-background/80 backdrop-blur-xl py-4 -mx-4 px-4 border-t border-border">
          <Button
            onClick={onContinue}
            className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary-hover"
          >
            Começar Exercícios
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
