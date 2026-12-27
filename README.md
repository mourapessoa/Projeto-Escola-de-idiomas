# Escola de Idiomas Nações

[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-2ea44f.svg)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase&logoColor=white)](https://supabase.com)
[![PRs bem-vindos](https://img.shields.io/badge/PRs-bem--vindos-blueviolet.svg)](#como-contribuir)

Plataforma **gratuita e de código aberto** para estudar idiomas. Lições curtas de **inglês, espanhol, francês e mandarim** — todas ensinadas a partir do português — com fase de ensino, exercícios interativos, vocabulário e gamificação. Sem paywall, sem plano premium e sem depender de terceiros: use a instância pública ou hospede a sua.

> **Licença MIT:** use, copie, modifique, distribua e hospede à vontade. O objetivo é simples: ajudar quem quer estudar idiomas.

## Índice

- [Funcionalidades](#funcionalidades)
- [Stack](#stack)
- [Rodando localmente](#rodando-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Banco de dados e segurança](#banco-de-dados-e-segurança)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Scripts](#scripts)
- [Solução de problemas](#solução-de-problemas)
- [Roadmap](#roadmap)
- [Como contribuir](#como-contribuir)
- [Licença](#licença)
- [In English](#in-english)

## Funcionalidades

- 🌎 **4 idiomas** — inglês, espanhol, francês e mandarim, sempre ensinados a partir do português; escolha o idioma no cadastro, no dashboard ou no perfil
- 📚 **Lições interativas** — cada lição começa com uma fase de ensino (conteúdo, vocabulário, exemplos) antes dos exercícios, com pronúncia por síntese de voz do navegador
- 🎯 **6 tipos de exercício** — múltipla escolha, preencher lacuna, tradução, ouvir e escrever, ordenar palavras e verdadeiro/falso (com correção que ignora acentos, tons, pontuação e maiúsculas)
- 🀄 **Mandarim com pinyin** — pronúncia em pinyin na fase de ensino e nos cartões, aceita como resposta alternativa, e ordenação de frases por caracteres
- ❤️ **Gamificação** — XP, níveis, sequência de dias (streak), vidas (corações) e progresso por lição
- 🗂️ **Vocabulário** — cartões de estudo gerados a partir das lições, com filtro e contagem por idioma
- 📊 **Dashboard do aluno** — estatísticas, progresso por idioma e lições publicadas do idioma escolhido (atribuídas ficam em destaque)
- 🛠️ **Painel administrativo** (`/admin`) — gerenciar usuários, alunos, lições (criar/editar/publicar por idioma) e atribuir lições com filtro por idioma
- 🔐 **Autenticação** — e-mail/senha e login com Google via Supabase Auth
- 🌗 **Tema claro, escuro ou do sistema** e layout responsivo
- 🌱 **Conteúdo inicial** — 10 lições de exemplo em `supabase/seed.sql` (4 de inglês, 2 de espanhol, 2 de francês e 2 de mandarim)
- 🧪 **Testes do motor** — `npm test` cobre o gerador de exercícios e a correção de respostas nos 4 idiomas

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Linguagem | TypeScript 5 |
| Estilo | Tailwind CSS 4 + componentes no estilo shadcn/ui |
| Banco e Auth | [Supabase](https://supabase.com) (Postgres + Auth + Row Level Security) |
| Animações | GSAP |
| Ícones | Lucide React |

## Rodando localmente

### Pré-requisitos

- [Node.js](https://nodejs.org) 24 ou superior (recomendado: o Next.js 16 exige Node 20.9+, mas `npm test` usa o runner nativo com TypeScript e precisa do Node 24)
- Uma conta e um projeto no [Supabase](https://supabase.com) (o plano gratuito é suficiente)

### 1. Clone e instale

```bash
git clone https://github.com/mourapessoa/Projeto-Escola-de-idiomas.git
cd Projeto-Escola-de-idiomas
npm install
```

### 2. Configure as variáveis de ambiente

```bash
cp .env.example .env.local
```

Preencha o `.env.local` com os dados do seu projeto (veja [Variáveis de ambiente](#variáveis-de-ambiente)).

### 3. Crie as tabelas no Supabase

Abra **Supabase Dashboard → SQL Editor** do seu projeto e execute, nesta ordem, os arquivos de `supabase/migrations/`:

1. `20260827000000_initial_schema.sql` — cria `profiles`, `lessons`, `lesson_progress` e as políticas de RLS
2. `20260829000000_add_gamification_columns.sql` — adiciona XP, streak, nível e `xp_earned`
3. `20260831000000_add_student_lessons.sql` — cria `student_lessons` (atribuição de lições a alunos)
4. `20261227000000_security_and_profile_trigger.sql` — cria o profile automaticamente no cadastro e impede que alunos alterem o próprio `role`
5. `20261228000000_add_languages.sql` — adiciona `lessons.language` e `profiles.learning_language` (inglês, espanhol, francês e mandarim) e faz o cadastro respeitar o idioma escolhido

Depois, opcionalmente, execute `supabase/seed.sql` para carregar as 10 lições de exemplo (4 de inglês, 2 de espanhol, 2 de francês e 2 de mandarim). O seed usa `ON CONFLICT (slug) DO NOTHING`, então pode ser reexecutado em bancos que já têm as lições antigas.

> **Com Supabase CLI (alternativa):** `supabase link --project-ref <seu-ref>` e `supabase db push`. Localmente, `supabase start` + `supabase db reset` já aplica migrações e seed.

### 4. Crie sua conta e vire admin

1. Rode o app e crie sua conta em `/signup` (ou crie o usuário em **Authentication → Users**).
2. No SQL Editor, promova sua conta:

```sql
UPDATE profiles SET role = 'admin' WHERE email = 'seu@email.com';
```

### 5. Rode o projeto

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). 🎉

### Login com Google (opcional)

1. No [Google Cloud Console](https://console.cloud.google.com), crie um OAuth Client ID (tipo *Web application*) e adicione como redirect URI: `https://<seu-project-ref>.supabase.co/auth/v1/callback`
2. No Supabase: **Authentication → Providers → Google** → ative e cole Client ID e Client Secret
3. No Supabase: **Authentication → URL Configuration** → adicione `http://localhost:3000/dashboard` (e a URL de produção, se houver) em *Redirect URLs*
4. Se for usar o Supabase CLI, ajuste `site_url` em `supabase/config.toml`

## Variáveis de ambiente

Copie `.env.example` para `.env.local`. Só existem duas variáveis:

| Variável | Obrigatória | Onde encontrar |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Sim | Supabase Dashboard → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Sim | Supabase Dashboard → Project Settings → API → anon public |

> A chave `anon` é pública por design (vai para o navegador). A proteção dos dados depende das políticas de RLS.
> **Nunca** coloque a chave `service_role` no cliente nem commite `.env.local`. O `.gitignore` já bloqueia arquivos `.env*` (exceto `.env.example`).

## Banco de dados e segurança

Todas as tabelas têm **Row Level Security (RLS)** habilitado:

| Tabela | Quem acessa |
| --- | --- |
| `profiles` | Cada usuário lê/edita o próprio perfil; admins leem, editam e removem qualquer perfil |
| `lessons` | Lições publicadas são visíveis; admins gerenciam todas |
| `lesson_progress` | Cada aluno lê e grava apenas o próprio progresso |
| `student_lessons` | Alunos veem apenas as próprias atribuições; admins gerenciam tudo |

Proteções adicionais das migrações `20261227000000_security_and_profile_trigger.sql` e `20261228000000_add_languages.sql`:

- Trigger `on_auth_user_created` cria o `profile` automaticamente no cadastro (sempre como `student`, com `learning_language` validado entre os 4 idiomas e fallback `english`)
- Colunas `lessons.language` e `profiles.learning_language` têm `CHECK` restrito a `english`, `spanish`, `french` e `mandarin`
- Trigger `prevent_profile_role_change` impede que um aluno altere o próprio `role` para `admin`
- A policy de `INSERT` em `profiles` só aceita o próprio usuário com `role = 'student'`
- Funções `SECURITY DEFINER` usam `search_path = ''` e as funções de trigger não são executáveis via API

Encontrou uma vulnerabilidade? Evite abrir uma issue pública com detalhes de exploração — fale em privado com os mantenedores.

## Estrutura do projeto

```text
app/
├── page.tsx                 Landing page (open source, 100% gratuita, 4 idiomas)
├── login/ signup/           Autenticação (e-mail/senha + Google) e escolha do idioma
├── dashboard/               Painel do aluno com XP, streak, seletor de idioma e lições
├── lessons/[id]/            Player da lição (fase de ensino + exercícios)
├── vocabulario/             Cartões de vocabulário com filtro por idioma
├── perfil/                  Perfil do usuário e idioma em estudo
└── admin/                   Painel administrativo
    ├── users/ students/     Gestão de usuários e alunos
    ├── lessons/             Criar/editar/publicar lições por idioma
    └── assign-lessons/      Atribuir lições a alunos (com filtro por idioma)

components/
├── game/                    Motor do jogo e os 6 tipos de exercício
├── languages-section.tsx    Vitrine dos 4 idiomas na landing
├── layout/                  Navbar e sidebar do admin
└── ui/                      Componentes de interface

lib/
├── languages.ts             Registro dos idiomas (rótulos, selos, voz, textos)
├── speech.ts                Pronúncia via síntese de voz do navegador
├── game/engine.ts           Geração de exercícios, correção e progressão
├── game/engine.test.ts      Testes do motor (npm test)
└── supabase/                Clientes Supabase (browser e servidor)

supabase/
├── migrations/              Esquema, RLS, triggers e suporte a idiomas
├── seed.sql                 10 lições de exemplo (4 idiomas)
└── config.toml              Configuração do Supabase CLI

middleware.ts                Proteção de rotas e checagem de admin
types/database.ts            Tipos do banco
docs/PLANO-IDIOMAS.md        Plano, modelo de dados e formato de conteúdo dos idiomas
docs/PLANO-ADOCAO.md         Plano para levar a plataforma a mais gente
```

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:3000` |
| `npm run build` | Build de produção |
| `npm run start` | Executa o build de produção |
| `npm run lint` | Roda o ESLint |
| `npm test` | Roda os testes do motor de exercícios (Node 24+) |
| `npx tsc --noEmit` | Checagem de tipos |

Antes de abrir um Pull Request, rode `npm test`, `npm run lint`, `npx tsc --noEmit` e `npm run build`.

## Solução de problemas

| Problema | Causa provável / solução |
| --- | --- |
| Tela em branco ou erro de Supabase | `.env.local` ausente ou com URL/chave erradas — recarregue após salvar o arquivo |
| Não apareço como admin | Falta rodar o `UPDATE profiles SET role = 'admin'` com o e-mail da sua conta |
| Erro ao salvar o idioma no dashboard/perfil | Falta aplicar a migração `20261228000000_add_languages.sql` (coluna `profiles.learning_language`) |
| Lições vazias no dashboard | Aplique todas as migrações, rode `supabase/seed.sql` e confira se o idioma selecionado tem lições publicadas em `/admin/lessons` |
| Login com Google redireciona para erro | Confira o redirect URI no Google Cloud e as *Redirect URLs* no Supabase |
| Aluno não vê lições de um idioma | Lições precisam estar publicadas com aquele `language`; alunos veem todas as publicadas do idioma escolhido (atribuídas ficam em destaque) |
| Voz não toca em alguma lição | O navegador/sistema pode não ter vozes instaladas para o idioma (ex.: `zh-CN`); os exercícios continuam funcionando sem áudio |

## Roadmap

Quer ajudar a levar o Idiomas Nações para mais gente? Veja o [plano de adoção](docs/PLANO-ADOCAO.md) com fases, ideias de produto, canais de divulgação e métricas. O plano técnico e o formato de conteúdo dos idiomas estão em [docs/PLANO-IDIOMAS.md](docs/PLANO-IDIOMAS.md).

Ideias de curto prazo:

- [x] Quatro idiomas (inglês, espanhol, francês e mandarim) com lições, vocabulário e admin por idioma
- [x] Testes do motor de exercícios (`npm test`)
- [ ] Teste de nivelamento no onboarding
- [ ] Mais lições (níveis A1 a B1) para os 4 idiomas
- [ ] Repetição espaçada de vocabulário
- [ ] PWA instalável com suporte offline
- [ ] Tradução da interface (EN/ES)
- [ ] CI no GitHub Actions (hoje os testes rodam localmente via `npm test`)

## Como contribuir

Toda ajuda é bem-vinda — código, conteúdo, tradução, design, documentação ou divulgação.

1. Faça um *fork* do repositório
2. Crie uma branch: `git checkout -b feat/minha-contribuicao`
3. Faça suas alterações seguindo o estilo do projeto
4. Rode `npm test`, `npm run lint`, `npx tsc --noEmit` e `npm run build`
5. Abra um Pull Request descrevendo o que mudou

**Ideias de contribuição para começar:**

- Criar novas lições e vocabulário em qualquer um dos 4 idiomas (veja o checklist em `docs/PLANO-IDIOMAS.md`; edite `supabase/seed.sql` ou use o painel admin)
- Revisar textos e traduções (especialmente conteúdo em mandarim, francês e espanhol)
- Melhorar acessibilidade (teclado, leitores de tela, contraste)
- Escrever testes
- Reportar bugs com passos para reproduzir

## Licença

Distribuído sob a licença [MIT](LICENSE). © Escola de Idiomas Nações e contribuidores.

## In English

**Escola de Idiomas Nações** is a free and open-source language-learning platform built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Supabase. Learners study **English, Spanish, French or Mandarin**, all taught from Brazilian Portuguese, with a teaching phase, six interactive exercise types (accent-, tone- and punctuation-insensitive answer checking, pinyin accepted for Mandarin), browser text-to-speech pronunciation, gamification (XP, levels, streaks, hearts), a vocabulary review page with per-language filtering, a student dashboard and an admin panel for managing users, lessons per language and assignments. Ships with 10 sample lessons in `supabase/seed.sql` and unit tests for the exercise engine (`npm test`). See [Set up locally](#rodando-localmente) to run your own instance — it takes about five minutes with a free Supabase project. Licensed under MIT. Technical plan and content format: [`docs/PLANO-IDIOMAS.md`](docs/PLANO-IDIOMAS.md) (in Portuguese).
