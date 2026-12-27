# Plano de idiomas — Inglês, Espanhol, Francês e Mandarim

> **Status:** Fase 1 implementada. Este documento registra o plano, as decisões técnicas e o formato de conteúdo para manter e ampliar o suporte aos quatro idiomas.

## 1. Objetivo e escopo

Permitir que qualquer pessoa estude **inglês, espanhol, francês ou mandarim** na mesma plataforma, com todo o conteúdo **ensinado a partir do português** (PT → idioma-alvo).

Entregue nesta fase:

- Escolha do idioma no cadastro, no dashboard e no perfil
- Lições, exercícios, vocabulário e painel admin cientes do idioma
- Suporte a mandarim com **pinyin** (aceito como resposta alternativa) e ordenação por caracteres
- Pronúncia via síntese de voz do navegador no idioma estudado
- 6 novas lições de exemplo (2 de espanhol, 2 de francês e 2 de mandarim), além das 4 de inglês
- Testes unitários do motor de exercícios (`npm test`)

Fora do escopo desta fase (roadmap na seção 11):

- Tradução da interface (i18n) — a interface continua em português
- Áudio gravado por falantes nativos
- Lições intermediárias/avançadas e revisão pedagógica por falantes nativos
- Teste de nivelamento por idioma

## 2. Decisões de arquitetura

| Código | Idioma | Nome nativo | Selo | Voz (BCP-47) | `questionLabel` |
| --- | --- | --- | --- | --- | --- |
| `english` | Inglês | English | EN | `en-US` | em inglês |
| `spanish` | Espanhol | Español | ES | `es-ES` | em espanhol |
| `french` | Francês | Français | FR | `fr-FR` | em francês |
| `mandarin` | Mandarim | 中文 | ZH | `zh-CN` | em mandarim |

- **Fonte única de verdade:** `lib/languages.ts` concentra rótulos, selos, classes Tailwind dos badges, código de voz, textos da landing e o `questionLabel`. Nunca hardcode "inglês" em telas ou exercícios novos.
- **Códigos explícitos** (`english`, `spanish`, `french`, `mandarin`) em vez de `en/es/fr/zh`, evitando ambiguidade com códigos de idioma de interface.
- **Fallback seguro:** `getLanguage(code)` devolve a configuração de inglês para `null`, `undefined` ou valores desconhecidos. O padrão é `DEFAULT_LANGUAGE = "english"`.
- **Conteúdo no mesmo formato JSON** (blocos `heading`, `paragraph`, `vocabulary`, `example`, `list`, `exercise`). Lições novas usam `target`; lições antigas com `english` continuam funcionando via `getExampleTarget()`.
- **Mandarim com pinyin opcional:** campos `romanization` e `exampleRomanization` nos itens de vocabulário e `targetRomanization` nos exemplos. O pinyin aparece na fase de ensino e nos cartões de vocabulário, e é aceito como resposta.
- **Sem dependência externa de voz:** `lib/speech.ts` usa a Web Speech API (`speechSynthesis`) com o código de voz do idioma e fallback silencioso quando o navegador não tem vozes instaladas.

## 3. Modelo de dados

Migração: `supabase/migrations/20261228000000_add_languages.sql` (idempotente; resumo abaixo — no arquivo as constraints são criadas com verificação prévia em `pg_constraint`).

```sql
-- Lições: idioma ensinado (padrão inglês; lições existentes recebem 'english')
ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'english'
  CHECK (language IN ('english', 'spanish', 'french', 'mandarin'));

CREATE INDEX IF NOT EXISTS idx_lessons_language_published
  ON public.lessons(language, published);

-- Alunos: idioma em estudo (padrão inglês)
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS learning_language TEXT NOT NULL DEFAULT 'english'
  CHECK (learning_language IN ('english', 'spanish', 'french', 'mandarin'));
```

- O trigger `handle_new_user()` passa a ler `NEW.raw_user_meta_data ->> 'learning_language'`, valida contra a lista de códigos e usa `'english'` como fallback. O cadastro envia `options.data.learning_language`.
- A segurança não muda: RLS continua igual e o trigger `prevent_profile_role_change` segue impedindo que um aluno altere o próprio `role`. O aluno só pode atualizar o próprio perfil (incluindo `learning_language`).
- **Visibilidade das lições:** alunos veem todas as lições **publicadas** do idioma escolhido (autoestudo); as atribuídas em `student_lessons` continuam existindo e ganham o selo "Atribuída". Admins veem todas, inclusive rascunhos.
- Tipos em `types/database.ts`: `Profile.learning_language`, `Lesson.language`, `LanguageCode`, `VocabularyItem.romanization`, `VocabularyItem.exampleRomanization`, bloco `example.target` e `example.targetRomanization`.

## 4. Motor de exercícios (`lib/game/engine.ts`)

Assinatura principal:

```ts
generateExercisesFromContent(content, lessonId, language = "english")
```

- **Perguntas em português** montadas com `${lang.questionLabel}` (que já inclui "em"):
  - `Como se diz "obrigado" em espanhol?`
  - `Qual palavra significa "obrigado" em mandarim?`
- **Normalização de respostas** (`normalizeAnswer`): remove acentos e tons (NFD), ignora maiúsculas, pontuação e espaços. Assim `¿Cómo estás?` = `como estas`, `¡Hola!` = `hola` e `Nǐ hǎo` = `ni hao`.
- **Alternativas aceitas** (`accept`): para itens com `romanization`, o pinyin com e sem espaços é aceito junto com os caracteres. Ex.: `你好` aceita `nǐ hǎo`, `nǐhǎo` e, pela normalização, `ni hao` ou `nihao`.
- **Ordenar palavras** (`pickWordOrderPhrase`): escolhe a maior frase de 3 a 8 tokens do exemplo.
  - Idiomas com espaço (inglês, espanhol, francês): tokens separados por espaço, `joinWith = " "`.
  - Mandarim (detectado por caracteres CJK em `usesCharacterTokens`): tokens por caractere, `joinWith = ""`.
- **Seis tipos de exercício** preservados: múltipla escolha (incluindo as do bloco `exercise` e até 3 geradas do vocabulário quando há 4+ itens), preencher lacuna (quando o exemplo contém `word`), tradução, ouvir e digitar, ordenar palavras e verdadeiro/falso.
- **Máximo de 10 exercícios** por lição via `selectExercises`, garantindo pelo menos um de cada tipo disponível antes de completar o restante.
- **Fallback genérico** de exercícios em inglês só é usado quando `language === "english"` e a lição tem menos de 5 exercícios (compatibilidade com lições antigas sem vocabulário).

Testes: `lib/game/engine.test.ts`, executados com `npm test` (runner nativo do Node com TypeScript). Cobrem registro de idiomas, normalização, alternativas de resposta, tokenização, frases de ordenar palavras, exemplos legados, geração completa dos 6 tipos em mandarim, lições antigas de inglês e lições vazias.

## 5. Formato de conteúdo das lições

O conteúdo é um JSONB com `objective` e `blocks`. Exemplos:

**Vocabulário em espanhol**

```json
{
  "type": "vocabulary",
  "items": [
    { "word": "Buenos días", "meaning": "Bom dia", "example": "Buenos días, ¿cómo estás?" },
    { "word": "Mucho gusto", "meaning": "Prazer em conhecê-lo", "example": "Mucho gusto, soy Ana." }
  ]
}
```

**Exemplo (novo campo `target`; `english` continua aceito para lições antigas)**

```json
{
  "type": "example",
  "target": "Bonjour ! Je m'appelle Ana et je suis brésilienne.",
  "portuguese": "Olá! Meu nome é Ana e eu sou brasileira."
}
```

**Vocabulário em mandarim (com pinyin)**

```json
{
  "type": "vocabulary",
  "items": [
    {
      "word": "你好",
      "meaning": "Olá",
      "romanization": "nǐ hǎo",
      "example": "你好！",
      "exampleRomanization": "Nǐ hǎo!"
    }
  ]
}
```

**Exemplo em mandarim**

```json
{
  "type": "example",
  "target": "你好！你叫什么名字？",
  "targetRomanization": "Nǐ hǎo! Nǐ jiào shénme míngzi?",
  "portuguese": "Olá! Qual é o seu nome?"
}
```

**Múltipla escolha própria da lição** (`correct` é o índice da resposta em `options`)

```json
{
  "type": "exercise",
  "question": "Como você pede a conta em espanhol?",
  "options": ["La cuenta, por favor.", "La carta, por favor.", "El menú, por favor.", "Buenas noches."],
  "correct": 0
}
```

### Checklist para criar/editar lições

1. Selecione o **idioma ensinado** no formulário do admin (ou preencha `language` no seed).
2. Ensine **a partir do português**: `meaning`, `portuguese`, enunciados e traduções em PT-BR.
3. Use `target` (não `english`) em lições novas, e `targetRomanization` para mandarim.
4. Para gerar exercício de **preencher lacuna**, o `example` do item precisa conter exatamente o `word` (a comparação ignora maiúsculas/minúsculas).
5. Para gerar **ordenar palavras**, inclua ao menos um exemplo com frase de 3 a 8 tokens (em mandarim, 3 a 8 caracteres, incluindo pontuação).
6. Em **mandarim**, sempre informe `romanization` (pinyin com tons) nos itens de vocabulário — além de exibir a pronúncia, ele vira resposta alternativa aceita.
7. Em lições de espanhol e francês, cuide da pontuação e acentuação corretas (`¿`, `¡`, `ç`, `é` etc.); a correção ignora acentos e sinais, mas o conteúdo ensina a grafia certa.
8. Evite `"` dentro de strings JSON em `seed.sql` (ou escape com `\"`); apóstrofos em francês precisam ser duplicados (`''`) por estarem dentro de string SQL.

## 6. Experiência do aluno

- **Cadastro (`/signup`):** seletor com os 4 idiomas (padrão inglês), enviado em `options.data.learning_language`. A landing page abre o cadastro com `?lang=spanish` já pré-selecionado. Login com Google leva o idioma em `?lang=` para o dashboard.
- **Dashboard (`/dashboard`):** seletor de idioma em destaque que salva `profiles.learning_language` de forma otimista (com rollback em erro). Estatísticas de "Feitas" e progresso são calculadas por idioma. Lições filtradas pelo idioma ativo, com selo do idioma, nível e "Atribuída" quando houver atribuição.
- **Lição (`/lessons/[id]`):** fase de ensino mostra o idioma estudado, pronúncia (pinyin) e botões de ouvir; exercícios usam o código de voz correto, enunciados no idioma certo e correção normalizada. Mandarim aceita caracteres ou pinyin com/sem tons.
- **Vocabulário (`/vocabulario`):** filtro "Todos" + 4 idiomas com contagem de palavras por idioma, selo de idioma em cada cartão, exibição de pinyin e modo estudo respeitando o filtro.
- **Perfil (`/perfil`):** mostra e permite trocar o idioma em estudo.
- **Landing page (`/`):** hero com exemplo em cada idioma, seção "Qual idioma você quer aprender?" com os 4 idiomas e CTA direto para o cadastro com o idioma escolhido; textos de benefícios, passos, CTA e metadados atualizados.

## 7. Painel administrativo

- **Nova lição / Editar lição:** campo "Idioma ensinado" com os 4 idiomas (padrão inglês); grava `lessons.language`.
- **Lista de lições:** coluna "Idioma" com selo e filtro por idioma (além de status e nível).
- **Atribuir lições:** ao selecionar um aluno, o filtro pula para o idioma em estudo dele; filtro "Todos" + 4 idiomas; selos de idioma nas lições e nas atribuições; é possível atribuir lições de qualquer idioma.
- **Dashboard admin:** subtítulo das lições mostra idioma e nível.

## 8. Conteúdo inicial (`supabase/seed.sql`)

10 lições iniciantes, todas com `language` explícito e `ON CONFLICT (slug) DO NOTHING` (pode ser reexecutado com segurança em bancos que já têm as 4 lições de inglês):

| Ordem | Idioma | Slug | Tema | Duração |
| --- | --- | --- | --- | --- |
| 1 | Inglês | `introduzindo-se` | Apresentações básicas | 15 min |
| 2 | Inglês | `saudacoes` | Saudações e "How are you?" | 12 min |
| 3 | Inglês | `de-onde-voce-e` | Países e nacionalidades | 18 min |
| 4 | Inglês | `rotina-diaria` | Rotina diária | 20 min |
| 5 | Espanhol | `espanhol-saudacoes-e-apresentacoes` | Saudações e apresentações | 15 min |
| 6 | Espanhol | `espanhol-no-restaurante` | Pedir no restaurante | 15 min |
| 7 | Francês | `frances-saudacoes-e-apresentacoes` | Saudações e apresentações | 15 min |
| 8 | Francês | `frances-no-cafe` | Pedir no café | 12 min |
| 9 | Mandarim | `mandarim-saudacoes-e-apresentacoes` | Saudações, nome e agradecimento (com pinyin) | 15 min |
| 10 | Mandarim | `mandarim-numeros-e-compras` | Números 1–5 e preços (com pinyin) | 15 min |

As 4 lições de inglês mantêm o campo legado `english` nos exemplos para exercitar a compatibilidade; as novas usam `target`/`targetRomanization`/`romanization`.

## 9. Como aplicar em um banco existente

1. No Supabase Dashboard → **SQL Editor**, execute `supabase/migrations/20261228000000_add_languages.sql` (ou `supabase db push` com a CLI). Lições e perfis existentes recebem `'english'` automaticamente.
2. Opcional: execute `supabase/seed.sql` para adicionar as 6 novas lições. As 4 de inglês já existentes são ignoradas por `ON CONFLICT (slug) DO NOTHING`.
3. Publique o app atualizado. Sem a migração, o dashboard não conseguirá salvar `learning_language` (a coluna não existe) — aplique a migração antes do deploy.
4. Lições antigas criadas pelo admin continuam válidas: sem `language` ficam como `english` pelo valor padrão da coluna e pelo fallback de `getLanguage()`.

## 10. Testes e validação

| Verificação | Resultado |
| --- | --- |
| `npm test` | 9/9 testes passando (`lib/game/engine.test.ts`) |
| `npx tsc --noEmit` | sem erros |
| `npm run lint` | 0 erros (3 avisos pré-existentes em `lesson-game.tsx` e `true-false.tsx`) |
| `npm run build` | build de produção concluído (15 rotas) |
| Validação do seed | os 10 blocos JSON do `seed.sql` foram parseados e geraram 10 exercícios cada com os 6 tipos disponíveis |

## 11. Roadmap

- [ ] Mais lições por idioma (A1 → B1) com revisão de falantes nativos/professores
- [ ] Teste de nivelamento por idioma
- [ ] Repetição espaçada de vocabulário por idioma
- [ ] Interface traduzida (PT/EN/ES) — i18n
- [ ] Áudio gravado por falantes nativos (com fallback para TTS)
- [ ] Mandarim: opção de ocultar pinyin em níveis avançados e exercícios de tons
- [ ] Outros idiomas (ex.: alemão, italiano, japonês) seguindo o mesmo registro em `lib/languages.ts` + lições com `language`

## 12. Arquivos principais

**Novos**

- `lib/languages.ts` — registro dos idiomas
- `lib/speech.ts` — síntese de voz por idioma
- `lib/game/engine.test.ts` — testes do motor
- `components/languages-section.tsx` — vitrine dos 4 idiomas na landing
- `supabase/migrations/20261228000000_add_languages.sql` — colunas e trigger
- `docs/PLANO-IDIOMAS.md` — este documento

**Atualizados**

- `lib/game/engine.ts`, `types/database.ts`, `tsconfig.json`, `package.json`
- `components/game/*`, `components/vocabulary-card.tsx`, `components/providers.tsx`
- `components/hero-section.tsx`, `benefits-section.tsx`, `steps-section.tsx`, `cta-section.tsx`
- `app/page.tsx`, `app/layout.tsx`, `app/signup/page.tsx`, `app/dashboard/page.tsx`, `app/perfil/page.tsx`, `app/vocabulario/page.tsx`, `app/lessons/[id]/page.tsx`
- `app/admin/page.tsx`, `app/admin/lessons/page.tsx`, `app/admin/lessons/new/page.tsx`, `app/admin/lessons/[id]/edit/page.tsx`, `app/admin/assign-lessons/page.tsx`
- `supabase/seed.sql`, `README.md`, `docs/PLANO-ADOCAO.md`
