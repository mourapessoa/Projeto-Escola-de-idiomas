export type ExerciseType =
  | "multiple_choice"
  | "fill_blank"
  | "translate"
  | "listen_type"
  | "word_order"
  | "true_false";

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  sentence?: string;
  options?: string[];
  correct: string | string[];
  hint?: string;
  vocabulary?: { word: string; meaning: string; example?: string };
}

export interface LessonGame {
  id: string;
  title: string;
  level: string;
  description: string | null;
  exercises: Exercise[];
  xpReward: number;
}

export function generateExercisesFromContent(
  content: { blocks: Array<{ type: string; [key: string]: unknown }> },
  lessonId: string
): Exercise[] {
  const exercises: Exercise[] = [];
  let idx = 0;

  for (const block of content.blocks) {
    if (block.type === "exercise") {
      const ex = block as unknown as { question: string; options: string[]; correct: number };
      exercises.push({
        id: `${lessonId}-ex-${idx++}`,
        type: "multiple_choice",
        question: ex.question,
        options: ex.options,
        correct: ex.options[ex.correct],
      });
    }

    if (block.type === "vocabulary") {
      const vocab = block as unknown as {
        items: Array<{ word: string; meaning: string; example?: string }>;
      };
      for (const item of vocab.items) {
        // Generate fill-in-the-blank from vocabulary
        if (item.example) {
          const blank = item.example.replace(
            new RegExp(item.word, "gi"),
            "_____"
          );
          if (blank !== item.example) {
            exercises.push({
              id: `${lessonId}-vocab-${idx++}`,
              type: "fill_blank",
              question: `Preencha a lacuna:`,
              sentence: blank,
              correct: item.word,
              hint: item.meaning,
              vocabulary: item,
            });
          }
        }

        // Generate translate exercise
        exercises.push({
          id: `${lessonId}-trans-${idx++}`,
          type: "translate",
          question: `Como se diz "${item.meaning}" em inglês?`,
          correct: item.word,
          hint: item.example,
        });

        // Generate listen-type exercise
        exercises.push({
          id: `${lessonId}-listen-${idx++}`,
          type: "listen_type",
          question: "Ouça e digite o que você ouviu:",
          sentence: item.word,
          correct: item.word,
          hint: item.meaning,
        });
      }
    }

    if (block.type === "example") {
      const ex = block as unknown as { english: string; portuguese: string };
      // Generate true/false
      exercises.push({
        id: `${lessonId}-tf-${idx++}`,
        type: "true_false",
        question: `Verdadeiro ou falso:`,
        sentence: ex.english,
        options: ["Verdadeiro", "Falso"],
        correct: "Verdadeiro",
        hint: ex.portuguese,
      });

      // Generate word order from example sentences
      if (ex.english.split(" ").length >= 3) {
        exercises.push({
          id: `${lessonId}-wo-${idx++}`,
          type: "word_order",
          question: "Monte a frase na ordem correta:",
          correct: ex.english,
          hint: ex.portuguese,
        });
      }
    }
  }

  // If we don't have enough exercises, generate some generic ones
  if (exercises.length < 5) {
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
        correct: "Thank you",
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

  // Shuffle and limit to 10 exercises max
  const shuffled = exercises.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
}
