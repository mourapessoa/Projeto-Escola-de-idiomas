import { DEFAULT_LANGUAGE, getLanguage, type LanguageCode } from "../languages.ts";

export type ExerciseType =
  | "multiple_choice"
  | "fill_blank"
  | "translate"
  | "listen_type"
  | "word_order"
  | "true_false";

export interface ExerciseVocabulary {
  word: string;
  meaning: string;
  example?: string;
  romanization?: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  /** Texto em português a ser traduzido (exercícios de tradução) */
  prompt?: string;
  sentence?: string;
  options?: string[];
  correct: string;
  /** Respostas alternativas aceitas (ex.: pinyin sem tons) */
  accept?: string[];
  /** Tokens do exercício de ordenar palavras */
  tokens?: string[];
  /** Separador ao juntar os tokens ("" para mandarim; " " para idiomas com espaço) */
  joinWith?: string;
  hint?: string;
  vocabulary?: ExerciseVocabulary;
}

export interface LessonGame {
  id: string;
  title: string;
  level: string;
  description: string | null;
  exercises: Exercise[];
  xpReward: number;
}

export interface RawContentBlock {
  type: string;
  [key: string]: unknown;
}

export interface RawExampleBlock {
  target?: string;
  /** Compatibilidade com lições antigas de inglês */
  english?: string;
  portuguese?: string;
}

/** Extrai a frase no idioma estudado (aceita `target` e o legado `english`). */
export function getExampleTarget(block: RawExampleBlock | RawContentBlock): string {
  const b = block as RawExampleBlock;
  return String(b.target ?? b.english ?? "").trim();
}

/** Extrai a tradução em português de um bloco de exemplo. */
export function getExampleTranslation(block: RawExampleBlock | RawContentBlock): string {
  const b = block as RawExampleBlock;
  return String(b.portuguese ?? "").trim();
}

/**
 * Normaliza uma resposta digitada para comparação:
 * ignora maiúsculas, acentos, tons do pinyin, pontuação e espaços.
 * Ex.: "¡Buenas tardes!" → "buenastardes"; "Nǐ hǎo" → "nihao".
 */
export function normalizeAnswer(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

/** Verifica se a resposta digitada confere com a correta ou com alguma alternativa aceita. */
export function isAnswerCorrect(input: string, correct: string, accept: string[] = []): boolean {
  const normalized = normalizeAnswer(input);
  if (!normalized) return false;
  if (normalized === normalizeAnswer(correct)) return true;
  return accept.some((alternative) => normalizeAnswer(alternative) === normalized);
}

/** Detecta caracteres CJK (chinês), que não usam espaço entre palavras. */
const CJK_PATTERN = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

export function usesCharacterTokens(sentence: string): boolean {
  return CJK_PATTERN.test(sentence);
}

/**
 * Divide uma frase em tokens para o exercício de ordenar palavras.
 * Mandarim (sem espaços) é dividido por caractere; inglês, espanhol e
 * francês são divididos por espaço.
 */
export function tokenizeSentence(sentence: string): string[] {
  const trimmed = sentence.trim();
  if (!trimmed) return [];
  return usesCharacterTokens(trimmed) ? Array.from(trimmed) : trimmed.split(/\s+/);
}

export interface WordOrderPhrase {
  tokens: string[];
  joinWith: string;
}

/**
 * Escolhe a melhor frase curta (3 a 8 tokens) de um exemplo para montar o exercício
 * de ordenar palavras. Retorna null se nenhuma frase servir.
 */
export function pickWordOrderPhrase(sentence: string): WordOrderPhrase | null {
  const trimmed = sentence.trim();
  if (!trimmed) return null;

  const characterTokens = usesCharacterTokens(trimmed);
  const joinWith = characterTokens ? "" : " ";
  const sentences = trimmed.match(/[^.!?。！？]+[.!?。！？]*/g) ?? [trimmed];

  let best: string[] | null = null;
  for (const part of sentences) {
    const partTrimmed = part.trim();
    if (!partTrimmed) continue;
    const tokens = characterTokens ? Array.from(partTrimmed) : partTrimmed.split(/\s+/);
    if (tokens.length >= 3 && tokens.length <= 8 && (!best || tokens.length > best.length)) {
      best = tokens;
    }
  }

  return best ? { tokens: best, joinWith } : null;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function romanizationAlternatives(romanization?: string): string[] | undefined {
  if (!romanization) return undefined;
  return [romanization, romanization.replace(/\s+/g, "")];
}

function asVocabularyItems(value: unknown): ExerciseVocabulary[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is ExerciseVocabulary =>
      !!item &&
      typeof item === "object" &&
      typeof (item as ExerciseVocabulary).word === "string" &&
      typeof (item as ExerciseVocabulary).meaning === "string"
  );
}

function selectExercises(pool: Exercise[], max: number): Exercise[] {
  if (pool.length <= max) return shuffle(pool);

  // Garante pelo menos um exercício de cada tipo disponível antes de completar o restante.
  const byType = new Map<ExerciseType, Exercise[]>();
  for (const exercise of pool) {
    const list = byType.get(exercise.type) ?? [];
    list.push(exercise);
    byType.set(exercise.type, list);
  }

  const picked: Exercise[] = [];
  const leftovers: Exercise[] = [];
  for (const list of byType.values()) {
    const shuffledList = shuffle(list);
    picked.push(shuffledList[0]);
    leftovers.push(...shuffledList.slice(1));
  }

  const rest = shuffle(leftovers);
  while (picked.length < max && rest.length > 0) {
    picked.push(rest.shift()!);
  }

  return shuffle(picked).slice(0, max);
}

export function generateExercisesFromContent(
  content: { blocks: Array<{ type: string; [key: string]: unknown }> },
  lessonId: string,
  language: LanguageCode = DEFAULT_LANGUAGE
): Exercise[] {
  const lang = getLanguage(language);
  const blocks = Array.isArray(content?.blocks) ? content.blocks : [];
  const exercises: Exercise[] = [];
  let idx = 0;

  const vocabulary = blocks
    .filter((block) => block.type === "vocabulary")
    .flatMap((block) => asVocabularyItems(block.items));

  for (const block of blocks) {
    if (block.type === "exercise") {
      const options = Array.isArray(block.options) ? block.options.map(String) : [];
      if (options.length === 0) continue;
      const correctIndex =
        typeof block.correct === "number" && block.correct >= 0 && block.correct < options.length
          ? block.correct
          : 0;
      exercises.push({
        id: `${lessonId}-ex-${idx++}`,
        type: "multiple_choice",
        question: String(block.question ?? ""),
        options,
        correct: options[correctIndex],
      });
    }

    if (block.type === "vocabulary") {
      for (const item of asVocabularyItems(block.items)) {
        const accept = romanizationAlternatives(item.romanization);
        const hint = item.romanization ? `${item.meaning} · ${item.romanization}` : item.meaning;

        // Preencher lacuna a partir da frase de exemplo
        if (item.example) {
          const blank = item.example.replace(new RegExp(escapeRegExp(item.word), "gi"), "_____");
          if (blank !== item.example) {
            exercises.push({
              id: `${lessonId}-vocab-${idx++}`,
              type: "fill_blank",
              question: "Preencha a lacuna:",
              sentence: blank,
              correct: item.word,
              accept,
              hint,
              vocabulary: item,
            });
          }
        }

        // Traduzir do português para o idioma estudado
        exercises.push({
          id: `${lessonId}-trans-${idx++}`,
          type: "translate",
          question: `Como se diz "${item.meaning}" ${lang.questionLabel}?`,
          prompt: item.meaning,
          correct: item.word,
          accept,
          hint: item.romanization
            ? `${item.romanization}${item.example ? ` · ex.: ${item.example}` : ""}`
            : item.example,
          vocabulary: item,
        });

        // Ouvir e escrever
        exercises.push({
          id: `${lessonId}-listen-${idx++}`,
          type: "listen_type",
          question: "Ouça e digite o que você ouviu:",
          sentence: item.word,
          correct: item.word,
          accept,
          hint,
          vocabulary: item,
        });
      }
    }

    if (block.type === "example") {
      const target = getExampleTarget(block);
      const translation = getExampleTranslation(block);
      if (!target) continue;

      const phrase = pickWordOrderPhrase(target);
      if (phrase) {
        exercises.push({
          id: `${lessonId}-wo-${idx++}`,
          type: "word_order",
          question: "Monte a frase na ordem correta:",
          correct: phrase.tokens.join(phrase.joinWith),
          tokens: phrase.tokens,
          joinWith: phrase.joinWith,
          hint: translation,
        });
      }
    }
  }

  // Verdadeiro ou falso: a palavra X significa Y? (alterna entre verdadeiro e falso)
  vocabulary.forEach((item, i) => {
    const wrongPool = vocabulary.filter(
      (other) =>
        normalizeAnswer(other.word) !== normalizeAnswer(item.word) &&
        normalizeAnswer(other.meaning) !== normalizeAnswer(item.meaning)
    );
    const isTrue = i % 2 === 0 || wrongPool.length === 0;
    const chosen = isTrue ? item : wrongPool[Math.floor(Math.random() * wrongPool.length)];
    exercises.push({
      id: `${lessonId}-tf-${idx++}`,
      type: "true_false",
      question: "Verdadeiro ou falso:",
      sentence: `"${item.word}" significa "${chosen.meaning}"`,
      options: ["Verdadeiro", "Falso"],
      correct: isTrue ? "Verdadeiro" : "Falso",
      hint: isTrue ? undefined : item.meaning,
      vocabulary: item,
    });
  });

  // Múltipla escolha a partir do vocabulário (até 3 perguntas)
  if (vocabulary.length >= 4) {
    let added = 0;
    const seenWords = new Set<string>();
    for (const item of shuffle(vocabulary)) {
      if (added >= 3) break;
      const key = normalizeAnswer(item.word);
      if (seenWords.has(key)) continue;
      seenWords.add(key);
      const distractors = shuffle(
        vocabulary.filter((other) => normalizeAnswer(other.word) !== key)
      ).slice(0, 3);
      if (distractors.length === 0) continue;
      const options = shuffle([item.word, ...distractors.map((d) => d.word)]);
      exercises.push({
        id: `${lessonId}-mc-${idx++}`,
        type: "multiple_choice",
        question: `Qual palavra significa "${item.meaning}" ${lang.questionLabel}?`,
        options,
        correct: item.word,
        vocabulary: item,
      });
      added++;
    }
  }

  // Fallback genérico apenas para lições antigas de inglês sem vocabulário
  if (exercises.length < 5 && language === DEFAULT_LANGUAGE) {
    const genericExercises: Exercise[] = [
      {
        id: `${lessonId}-gen-1`,
        type: "multiple_choice",
        question: "Qual é a tradução de 'Bom dia'?",
        options: ["Good morning", "Good night", "Good afternoon", "Good evening"],
        correct: "Good morning",
      },
      {
        id: `${lessonId}-gen-2`,
        type: "translate",
        question: "Como se diz 'Obrigado' em inglês?",
        prompt: "Obrigado",
        correct: "Thank you",
        accept: ["Thanks"],
      },
      {
        id: `${lessonId}-gen-3`,
        type: "fill_blank",
        question: "Preencha a lacuna:",
        sentence: "I ___ a student.",
        correct: "am",
      },
      {
        id: `${lessonId}-gen-4`,
        type: "true_false",
        question: "Verdadeiro ou falso:",
        sentence: "'Cat' significa 'Gato'",
        options: ["Verdadeiro", "Falso"],
        correct: "Verdadeiro",
      },
      {
        id: `${lessonId}-gen-5`,
        type: "multiple_choice",
        question: "Qual a forma correta?",
        options: ["She don't like", "She doesn't like", "She not like", "She no like"],
        correct: "She doesn't like",
      },
    ];
    exercises.push(...genericExercises.slice(0, 5 - exercises.length));
  }

  return selectExercises(exercises, 10);
}
