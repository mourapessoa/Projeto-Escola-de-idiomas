import assert from "node:assert/strict";
import { test } from "node:test";
import {
  generateExercisesFromContent,
  getExampleTarget,
  getExampleTranslation,
  isAnswerCorrect,
  normalizeAnswer,
  pickWordOrderPhrase,
  tokenizeSentence,
} from "./engine.ts";
import { getLanguage, LANGUAGE_LIST, LANGUAGE_CODES } from "../languages.ts";

test("registro de idiomas cobre inglês, espanhol, francês e mandarim", () => {
  assert.deepEqual([...LANGUAGE_CODES], ["english", "spanish", "french", "mandarin"]);
  assert.equal(LANGUAGE_LIST.length, 4);
  assert.equal(getLanguage("spanish").questionLabel, "em espanhol");
  assert.equal(getLanguage("french").speechLang, "fr-FR");
  assert.equal(getLanguage("mandarin").speechLang, "zh-CN");
  assert.equal(getLanguage(undefined).code, "english");
  assert.equal(getLanguage("klingon").code, "english");
});

test("normalização ignora acentos, tons, pontuação e espaços", () => {
  assert.equal(normalizeAnswer("¡Buenas tardes!"), "buenastardes");
  assert.equal(normalizeAnswer("nǐ hǎo"), "nihao");
  assert.equal(normalizeAnswer("Ça va ?"), "cava");
  assert.equal(normalizeAnswer("Bonjour !"), "bonjour");
  assert.equal(normalizeAnswer("   "), "");
});

test("respostas aceitam variações e alternativas (pinyin, acentos, pontuação)", () => {
  assert.equal(isAnswerCorrect("manana", "mañana"), true);
  assert.equal(isAnswerCorrect("¿Cómo estás?", "como estas"), true);
  assert.equal(isAnswerCorrect("francais", "français"), true);
  assert.equal(isAnswerCorrect("ni hao", "你好", ["nǐ hǎo", "nǐhǎo"]), true);
  assert.equal(isAnswerCorrect("nihao", "你好", ["nǐ hǎo", "nǐhǎo"]), true);
  assert.equal(isAnswerCorrect("你好", "你好"), true);
  assert.equal(isAnswerCorrect("xièxie", "你好", ["nǐ hǎo", "nǐhǎo"]), false);
  assert.equal(isAnswerCorrect("", "Olá"), false);
});

test("tokenização e escolha de frase curta funcionam para idiomas com e sem espaço", () => {
  assert.deepEqual(tokenizeSentence("My name is Ana."), ["My", "name", "is", "Ana."]);
  assert.deepEqual(tokenizeSentence("你好！"), ["你", "好", "！"]);

  const english = pickWordOrderPhrase(
    "Hello! My name is Ana. I am from São Paulo. Nice to meet you!"
  );
  assert.deepEqual(english, { tokens: ["I", "am", "from", "São", "Paulo."], joinWith: " " });

  const mandarin = pickWordOrderPhrase("你好！我叫安娜。你叫什么名字？");
  assert.deepEqual(mandarin, {
    tokens: ["你", "叫", "什", "么", "名", "字", "？"],
    joinWith: "",
  });

  assert.equal(pickWordOrderPhrase("Hi!"), null);
});

test("ordenar palavras usa a frase escolhida (não o exemplo inteiro) como resposta", () => {
  const content = {
    blocks: [
      {
        type: "example",
        target: "Hello! My name is Ana. I am from São Paulo.",
        portuguese: "Olá! Meu nome é Ana. Sou de São Paulo.",
      },
    ],
  };
  const exercises = generateExercisesFromContent(content, "lesson-multi", "english");
  const wordOrder = exercises.find((ex) => ex.type === "word_order");
  assert.ok(wordOrder);
  assert.deepEqual(wordOrder.tokens, ["I", "am", "from", "São", "Paulo."]);
  assert.equal(wordOrder.correct, wordOrder.tokens?.join(wordOrder.joinWith));
  assert.equal(wordOrder.correct, "I am from São Paulo.");
});

test("exemplos aceitam o campo novo `target` e o legado `english`", () => {
  assert.equal(getExampleTarget({ target: "Hola", portuguese: "Olá" }), "Hola");
  assert.equal(getExampleTarget({ english: "Hello", portuguese: "Olá" }), "Hello");
  assert.equal(getExampleTranslation({ english: "Hello", portuguese: "Olá" }), "Olá");
});

test("gera todos os 6 tipos de exercício para uma lição de mandarim", () => {
  const content = {
    blocks: [
      {
        type: "vocabulary",
        items: [
          { word: "你好", meaning: "Olá", example: "你好！我叫安娜。", romanization: "nǐ hǎo" },
          { word: "谢谢", meaning: "Obrigado(a)", example: "谢谢，安娜！", romanization: "xiè xie" },
          { word: "再见", meaning: "Tchau", example: "再见！", romanization: "zài jiàn" },
          { word: "早上好", meaning: "Bom dia", example: "早上好，安娜！", romanization: "zǎo shang hǎo" },
        ],
      },
      {
        type: "example",
        target: "你叫什么名字？",
        portuguese: "Como você se chama?",
      },
      {
        type: "exercise",
        question: "Como se diz 'obrigado(a)' em mandarim?",
        options: ["你好", "谢谢", "再见", "早上好"],
        correct: 1,
      },
    ],
  };

  const exercises = generateExercisesFromContent(content, "lesson-zh", "mandarin");

  assert.equal(exercises.length, 10);
  assert.equal(new Set(exercises.map((ex) => ex.id)).size, exercises.length);
  assert.deepEqual(
    new Set(exercises.map((ex) => ex.type)),
    new Set(["multiple_choice", "fill_blank", "translate", "listen_type", "word_order", "true_false"])
  );

  const translate = exercises.find((ex) => ex.type === "translate");
  assert.ok(translate);
  assert.equal(translate.question, `Como se diz "${translate.prompt}" em mandarim?`);
  const pinyin = translate.vocabulary?.romanization ?? "";
  assert.ok(pinyin.length > 0);
  assert.equal(isAnswerCorrect(pinyin, translate.correct, translate.accept), true);
  assert.equal(isAnswerCorrect(pinyin.replace(/\s+/g, ""), translate.correct, translate.accept), true);
  assert.equal(
    isAnswerCorrect(pinyin.normalize("NFD").replace(/[\u0300-\u036f]/g, ""), translate.correct, translate.accept),
    true
  );
  const otherWord = ["谢谢", "再见", "早上好", "你好"].find((word) => word !== translate.correct);
  assert.ok(otherWord);
  assert.equal(isAnswerCorrect(otherWord, translate.correct, translate.accept), false);

  const fillBlank = exercises.find((ex) => ex.type === "fill_blank");
  assert.ok(fillBlank);
  assert.match(fillBlank.sentence ?? "", /_____/);
  assert.equal(fillBlank.sentence?.includes(fillBlank.correct), false);
  assert.equal(
    isAnswerCorrect(fillBlank.vocabulary?.romanization ?? "", fillBlank.correct, fillBlank.accept),
    true
  );

  const wordOrder = exercises.find((ex) => ex.type === "word_order");
  assert.ok(wordOrder);
  assert.equal(wordOrder.joinWith, "");
  assert.equal(wordOrder.tokens?.join(wordOrder.joinWith), wordOrder.correct);
  assert.equal(wordOrder.correct, "你叫什么名字？");

  const trueFalse = exercises.filter((ex) => ex.type === "true_false");
  assert.ok(trueFalse.length >= 1);
  for (const ex of trueFalse) {
    assert.ok(ex.options?.includes(ex.correct));
    const meaning = ex.vocabulary?.meaning ?? "";
    if (ex.correct === "Verdadeiro") {
      assert.ok(ex.sentence?.includes(`"${meaning}"`));
    } else {
      assert.ok(ex.sentence && !ex.sentence.includes(`"${meaning}"`));
    }
  }
});

test("lições antigas de inglês continuam funcionando sem o parâmetro de idioma", () => {
  const content = {
    blocks: [
      {
        type: "vocabulary",
        items: [
          { word: "Good morning", meaning: "Bom dia", example: "Good morning, Ana!" },
          { word: "Thank you", meaning: "Obrigado(a)", example: "Thank you very much!" },
        ],
      },
      {
        type: "example",
        english: "My name is Ana.",
        portuguese: "Meu nome é Ana.",
      },
    ],
  };

  const exercises = generateExercisesFromContent(content, "lesson-en");
  const translate = exercises.find((ex) => ex.type === "translate");
  assert.ok(translate);
  assert.match(translate.question, /em inglês\?$/);

  const wordOrder = exercises.find((ex) => ex.type === "word_order");
  assert.ok(wordOrder);
  assert.deepEqual(wordOrder.tokens, ["My", "name", "is", "Ana."]);
  assert.equal(wordOrder.joinWith, " ");
});

test("lição sem exercícios suficientes não quebra e respeita o idioma", () => {
  const empty = generateExercisesFromContent({ blocks: [] }, "vazia", "french");
  assert.deepEqual(empty, []);

  const oneVocab = generateExercisesFromContent(
    {
      blocks: [
        { type: "vocabulary", items: [{ word: "Bonjour", meaning: "Olá" }] },
      ],
    },
    "fr-1",
    "french"
  );
  assert.ok(oneVocab.length >= 2);
  assert.ok(oneVocab.every((ex) => !ex.question.includes("inglês")));
  assert.ok(oneVocab.some((ex) => ex.question.includes("em francês")));
});
