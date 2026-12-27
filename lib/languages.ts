export const LANGUAGE_CODES = ["english", "spanish", "french", "mandarin"] as const;

export type LanguageCode = (typeof LANGUAGE_CODES)[number];

export interface LanguageConfig {
  code: LanguageCode;
  /** Nome em português (ex.: "Espanhol") */
  label: string;
  /** Nome no próprio idioma (ex.: "Español") */
  nativeLabel: string;
  /** Selo curto usado em badges (ex.: "ES") */
  badge: string;
  /** Como o idioma aparece nas perguntas: "em espanhol" */
  questionLabel: string;
  /** Código BCP-47 para síntese de voz (SpeechSynthesis) */
  speechLang: string;
  /** Classes Tailwind para o selo do idioma */
  badgeClass: string;
  /** Frase de exemplo exibida na landing page */
  sample: { text: string; pronunciation?: string; translation: string };
  /** Descrição curta exibida na landing page */
  description: string;
}

export const DEFAULT_LANGUAGE: LanguageCode = "english";

export const LANGUAGES: Record<LanguageCode, LanguageConfig> = {
  english: {
    code: "english",
    label: "Inglês",
    nativeLabel: "English",
    badge: "EN",
    questionLabel: "em inglês",
    speechLang: "en-US",
    badgeClass: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    sample: { text: "Hello! How are you?", translation: "Olá! Como vai você?" },
    description: "Do dia a dia ao trabalho: vocabulário essencial e frases que as pessoas realmente usam.",
  },
  spanish: {
    code: "spanish",
    label: "Espanhol",
    nativeLabel: "Español",
    badge: "ES",
    questionLabel: "em espanhol",
    speechLang: "es-ES",
    badgeClass: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    sample: { text: "¡Hola! ¿Cómo estás?", translation: "Olá! Como você está?" },
    description: "Perto do português e cheio de armadilhas divertidas: cumprimentos, números e conversas do dia a dia.",
  },
  french: {
    code: "french",
    label: "Francês",
    nativeLabel: "Français",
    badge: "FR",
    questionLabel: "em francês",
    speechLang: "fr-FR",
    badgeClass: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
    sample: { text: "Bonjour ! Comment ça va ?", translation: "Olá! Como vai?" },
    description: "Sons elegantes e expressões práticas: apresente-se, cumprimente e peça com educação.",
  },
  mandarin: {
    code: "mandarin",
    label: "Mandarim",
    nativeLabel: "中文",
    badge: "ZH",
    questionLabel: "em mandarim",
    speechLang: "zh-CN",
    badgeClass: "bg-red-500/10 text-red-500 border-red-500/20",
    sample: {
      text: "你好！你叫什么名字？",
      pronunciation: "Nǐ hǎo! Nǐ jiào shénme míngzi?",
      translation: "Olá! Como você se chama?",
    },
    description: "Caracteres, pinyin e tons sem mistério: comece com saudações e frases úteis, com pronúncia em pinyin.",
  },
};

export const LANGUAGE_LIST: LanguageConfig[] = LANGUAGE_CODES.map((code) => LANGUAGES[code]);

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && (LANGUAGE_CODES as readonly string[]).includes(value);
}

/** Retorna a configuração do idioma, com fallback seguro para inglês. */
export function getLanguage(code: string | null | undefined): LanguageConfig {
  return isLanguageCode(code) ? LANGUAGES[code] : LANGUAGES[DEFAULT_LANGUAGE];
}

export const LEVEL_LABELS: Record<string, string> = {
  beginner: "Iniciante",
  intermediate: "Intermediário",
  advanced: "Avançado",
};

export function getLevelLabel(level: string): string {
  return LEVEL_LABELS[level] ?? level;
}
