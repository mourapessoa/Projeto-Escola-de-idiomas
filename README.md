# Escola de Idiomas Nações

[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-2ea44f.svg)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase&logoColor=white)](https://supabase.com)
[![PRs bem-vindos](https://img.shields.io/badge/PRs-bem--vindos-blueviolet.svg)](#como-contribuir)

Plataforma **gratuita e de código aberto** para estudar idiomas. Lições curtas de inglês com fase de ensino, exercícios interativos, vocabulário e gamificação — sem paywall, sem plano premium e sem depender de terceiros: use a instância pública ou hospede a sua.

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

- 📚 **Lições interativas** — cada lição começa com uma fase de ensino (conteúdo, vocabulário, exemplos) antes dos exercícios
- 🎯 **6 tipos de exercício** — múltipla escolha, preencher lacuna, tradução, ouvir e escrever, ordenar palavras e verdadeiro/falso
- ❤️ **Gamificação** — XP, níveis, sequência de dias (streak), vidas (corações) e progresso por lição
- 🗂️ **Vocabulário** — cartões de estudo gerados a partir das lições
- 📊 **Dashboard do aluno** — estatísticas, progresso e lições atribuídas
- 🛠️ **Painel administrativo** (`/admin`) — gerenciar usuários, alunos, lições (criar/editar/publicar) e atribuir lições
- 🔐 **Autenticação** — e-mail/senha e login com Google via Supabase Auth
- 🌗 **Tema claro, escuro ou do sistema** e layout responsivo
- 🌱 **Conteúdo inicial** — 4 lições de inglês de exemplo em `supabase/seed.sql`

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

- [Node.js](https://nodejs.org) 20 ou superior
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

Depois, opcionalmente, execute `supabase/seed.sql` para carregar as 4 lições de exemplo.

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

Proteções adicionais da migração `20261227000000_security_and_profile_trigger.sql`:

- Trigger `on_auth_user_created` cria o `profile` automaticamente no cadastro (sempre como `student`)
- Trigger `prevent_profile_role_change` impede que um aluno altere o próprio `role` para `admin`
- A policy de `INSERT` em `profiles` só aceita o próprio usuário com `role = 'student'`
- Funções `SECURITY DEFINER` usam `search_path = ''` e as funções de trigger não são executáveis via API

Encontrou uma vulnerabilidade? Evite abrir uma issue pública com detalhes de exploração — fale em privado com os mantenedores.

## Estrutura do projeto

```text
app/
├── page.tsx                 Landing page (open source, 100% gratuita)
├── login/ signup/           Autenticação (e-mail/senha + Google)
├── dashboard/               Painel do aluno com XP, streak e lições
├── lessons/[id]/            Player da lição (fase de ensino + exercícios)
├── vocabulario/             Cartões de vocabulário
├── perfil/                  Perfil do usuário
└── admin/                   Painel administrativo
    ├── users/ students/     Gestão de usuários e alunos
    ├── lessons/             Criar/editar/publicar lições
    └── assign-lessons/      Atribuir lições a alunos

components/
├── game/                    Motor do jogo e os 6 tipos de exercício
├── layout/                  Navbar e sidebar do admin
└── ui/                      Componentes de interface

lib/
├── game/engine.ts           Regras de progressão, XP e níveis
└── supabase/                Clientes Supabase (browser e servidor)

supabase/
├── migrations/              Esquema, RLS e triggers
├── seed.sql                 4 lições de exemplo
└── config.toml              Configuração do Supabase CLI

middleware.ts                Proteção de rotas e checagem de admin
types/database.ts            Tipos do banco
docs/PLANO-ADOCAO.md         Plano para levar a plataforma a mais gente
```

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:3000` |
| `npm run build` | Build de produção |
| `npm run start` | Executa o build de produção |
| `npm run lint` | Roda o ESLint |
| `npx tsc --noEmit` | Checagem de tipos |

Antes de abrir um Pull Request, rode `npm run lint`, `npx tsc --noEmit` e `npm run build`.

## Solução de problemas

| Problema | Causa provável / solução |
| --- | --- |
| Tela em branco ou erro de Supabase | `.env.local` ausente ou com URL/chave erradas — recarregue após salvar o arquivo |
| Não apareço como admin | Falta rodar o `UPDATE profiles SET role = 'admin'` com o e-mail da sua conta |
| Lições vazias no dashboard | Rode `supabase/seed.sql` ou crie lições em `/admin/lessons` e atribua aos alunos |
| Login com Google redireciona para erro | Confira o redirect URI no Google Cloud e as *Redirect URLs* no Supabase |
| Aluno não vê lição nenhuma | Alunos só veem lições atribuídas a eles em `/admin/assign-lessons` |

## Roadmap

Quer ajudar a levar o Idiomas Nações para mais gente? Veja o [plano de adoção](docs/PLANO-ADOCAO.md) com fases, ideias de produto, canais de divulgação e métricas.

Ideias de curto prazo:

- [ ] Teste de nivelamento no onboarding
- [ ] Mais lições (níveis A1 a B1) e novos idiomas
- [ ] Repetição espaçada de vocabulário
- [ ] PWA instalável com suporte offline
- [ ] Tradução da interface (EN/ES)
- [ ] Testes automatizados e CI no GitHub Actions

## Como contribuir

Toda ajuda é bem-vinda — código, conteúdo, tradução, design, documentação ou divulgação.

1. Faça um *fork* do repositório
2. Crie uma branch: `git checkout -b feat/minha-contribuicao`
3. Faça suas alterações seguindo o estilo do projeto
4. Rode `npm run lint`, `npx tsc --noEmit` e `npm run build`
5. Abra um Pull Request descrevendo o que mudou

**Ideias de contribuição para começar:**

- Criar novas lições e vocabulário (edite `supabase/seed.sql` ou use o painel admin)
- Revisar textos e traduções
- Melhorar acessibilidade (teclado, leitores de tela, contraste)
- Escrever testes
- Reportar bugs com passos para reproduzir

## Licença

Distribuído sob a licença [MIT](LICENSE). © Escola de Idiomas Nações e contribuidores.

## In English

**Escola de Idiomas Nações** is a free and open-source language-learning platform built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Supabase. It features short English lessons with a teaching phase, six interactive exercise types, gamification (XP, levels, streaks, hearts), a vocabulary review page, a student dashboard and an admin panel for managing users, lessons and assignments. See [Set up locally](#rodando-localmente) to run your own instance — it takes about five minutes with a free Supabase project. Licensed under MIT.
