# Plano de adoção — Escola de Idiomas Nações

> Como fazer mais gente **gostar** e **usar** a plataforma: um plano aberto, gratuito e comunitário para estudar idiomas.

## 1. Resumo executivo

O Idiomas Nações tem três diferenciais que os concorrentes não têm juntos:

1. **Grátis de verdade** — sem paywall, sem plano premium, sem anúncios e sem limite de lições.
2. **Código aberto (MIT)** — qualquer pessoa pode usar, estudar o código, adaptar para a própria escola/turma e hospedar a sua versão.
3. **Feito para quem estuda, não para vender curso** — lições curtas e práticas de inglês, espanhol, francês e mandarim, sempre ensinadas a partir do português.

O plano se organiza em **5 fases**, da fundação técnica à sustentabilidade, com métricas claras e um checklist de lançamento. As fases podem rodar em paralelo, mas a ordem sugerida reduz retrabalho.

---

## 2. Proposta de valor e posicionamento

**Frase de posicionamento:**
> *"Aprenda inglês, espanhol, francês ou mandarim todos os dias, de graça, com lições de 15 minutos — e ajude a manter tudo aberto para todo mundo."*

**Para quem é:**

| Público | Dor | Por que o Idiomas Nações ganha |
| --- | --- | --- |
| Estudantes (ensino médio, ENEM, faculdade) | Curso particular é caro; apps têm paywall e energia de jogo demais | Grátis, leve, funciona no celular, com progresso visível |
| Adultos iniciantes ou voltando a estudar | Falta de tempo e vergonha de começar do zero | Lições de 15 min, sequência de dias, vocabulário do dia a dia |
| Professores e escolas comunitárias | Ferramentas prontas são pagas e engessadas | Painel admin para criar lições e atribuir a alunos; código aberto para adaptar |
| Pessoas que evitam Big Tech / querem privacidade | Dados em apps comerciais | Auto-hospedável no Supabase/Vercel, sem rastreadores de terceiros |
| Devs e entusiastas de open source | Querem contribuir com um projeto útil | Stack moderna (Next.js + Supabase), licença MIT, issues abertas |

**O que NÃO fazer:** prometer resultados que não existem ("fale fluente em 3 meses"), inventar números de alunos, criar falsa urgência ou usar depoimentos fictícios. A confiança é o ativo principal de um projeto aberto.

---

## 3. Fases

### Fase 0 — Fundação e confiança (semanas 1–4)

Objetivo: qualquer pessoa consegue clonar, rodar e confiar no projeto em menos de 10 minutos.

- [ ] Recriar/reativar o projeto Supabase e aplicar todas as migrações, incluindo a de segurança (`20261227000000_security_and_profile_trigger.sql`) e a de idiomas (`20261228000000_add_languages.sql`)
- [ ] Configurar o deploy (Vercel) com as variáveis de ambiente e um projeto Supabase próprio
- [ ] Ter uma **demonstração pública** funcionando (ex.: `demo.seudominio.com`) com dados de exemplo e uma conta demo somente leitura
- [ ] Adicionar CI no GitHub Actions: `npm run lint`, `npx tsc --noEmit`, `npm run build`
- [ ] Adicionar prints/GIF curto do produto no README (landing, lição, dashboard, admin)
- [ ] Criar `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` (Contributor Covenant) e templates de issue/PR em `.github/`
- [ ] Política de privacidade curta e honesta (quais dados: e-mail, nome, progresso — e para quê)
- [ ] Revisar acessibilidade básica (contraste, foco visível, navegação por teclado, `aria-label`) e rodar Lighthouse
- [ ] Auditar RLS: nenhum dado de aluno legível por outro aluno ou por visitante anônimo

**Critério de saída:** um estranho consegue seguir o README, rodar o app e concluir uma lição sem pedir ajuda.

### Fase 1 — Produto que retém (mês 2–3)

Objetivo: o aluno cria conta, conclui a primeira lição no mesmo dia e volta na semana seguinte.

- [ ] **Onboarding em 3 passos**: objetivo (viagem, trabalho, estudos, curiosidade) → teste de nivelamento de 5 perguntas → primeira lição sugerida
- [ ] **Lição de demonstração sem login** na landing page (1 exercício de cada tipo) para o visitante sentir o produto antes de cadastrar
- [ ] **Mais conteúdo**: 20–30 lições por idioma (A1 → B1) e vocabulário temático (viagem, trabalho, comida, casa, dia a dia) com revisão de falantes nativos
- [ ] **Revisão espaçada** de vocabulário: o que o aluno errou volta nos próximos dias
- [ ] **Feedback explicativo** quando o aluno erra ("*I wake up at 7 AM* — use *at* com horários")
- [ ] **Lembretes leves**: e-mail semanal de progresso e/ou notificação via PWA (com opção de desativar)
- [ ] **Conquistas e metas**: meta semanal de lições, medalhas, desafio de 7 dias
- [ ] **Pronúncia**: botão de ouvir a palavra/frase (TTS do navegador ou arquivo de áudio)
- [ ] **PWA instalável** com noções básicas de offline
- [ ] **Turmas**: código de turma para professor acompanhar alunos sem precisar de planilha
- [ ] **Interface em PT/EN/ES** (i18n) — começa a atrair estudantes de outras línguas
- [ ] Acessibilidade AA e revisão de textos

**Critério de saída:** ativação (cadastro → primeira lição concluída em 24 h) ≥ 40% e retenção D7 ≥ 20% entre usuários convidados.

### Fase 2 — Comunidade e contribuição aberta (mês 3–4)

Objetivo: transformar usuários em colaboradores.

- [ ] Habilitar **GitHub Discussions** para dúvidas, sugestões e mostrar seu progresso
- [ ] Marcar 10–15 issues com `good first issue` e `help wanted`
- [ ] **Guia de criação de lições**: formato JSON explicado passo a passo no README/docs (base inicial em `docs/PLANO-IDIOMAS.md`)
- [ ] **Revisão aberta de conteúdo**: toda lição nova passa por um PR com revisão de outra pessoa
- [ ] **Programa de tradução** da interface via PRs (seção no CONTRIBUTING)
- [ ] Crédito a contribuidores no README e nas notas de release
- [ ] Embaixadores: convidar 3–5 professores/estudantes para testar turmas reais e dar feedback
- [ ] Canal de contato simples (Discussões + issue) e tempo de resposta público ("respondemos em até 72 h")

**Critério de saída:** ≥ 5 contribuidores externos com PR aceito e ≥ 10 discussões com resposta em 72 h.

### Fase 3 — Lançamento e distribuição (mês 4–6)

Objetivo: colocar o projeto na frente de quem quer estudar idiomas — sem gastar dinheiro em anúncios.

**Preparação do lançamento (2 semanas antes):**

- [ ] README com GIF de 15 s, prints e link da demo
- [ ] Página pública de lição/vocabulário para SEO (ex.: `/vocabulario/viagem` com traduções e exemplos)
- [ ] 2–3 artigos no blog: "Como estudar idiomas 15 min por dia", "Por que abrimos o código do nosso curso", "Lições de espanhol para viagem"
- [ ] GitHub: descrição, topics (`language-learning`, `nextjs`, `supabase`, `open-source`, `education`, `english-learning`, `spanish-learning`, `french-learning`, `mandarin-learning`), release `v0.1.0`
- [ ] Pedir feedback a 20–30 pessoas próximas antes de divulgar

**Canais (em ordem de custo-benefício):**

| Canal | Ação | Público |
| --- | --- | --- |
| Product Hunt | Lançamento com demo + print + história "open source e grátis" | Devs, early adopters |
| Show HN / Hacker News | Post "Show HN: Free open-source language learning platform" (em inglês) | Devs do mundo todo |
| Reddit | `r/Idiomas`, `r/EnglishLearning`, `r/SpanishLearning`, `r/FrenchLearning`, `r/ChineseLanguage`, `r/InternetIsBeautiful`, `r/opensource` (respeitando as regras de cada sub) | Estudantes e devs |
| LinkedIn | Post do mantenedor + convite a professores | Profissionais e educadores |
| TikTok / Reels / Shorts | Série "aprenda 1 frase por dia" com o link na bio | Estudantes jovens |
| Universidades e escolas | Cartaz/convite para professores usarem turmas e alunos como voluntários | Turmas inteiras |
| Newsletter | E-mail mensal com novidades e lição do mês (opt-in) | Base cadastrada |

**Critério de saída:** 1.000 visitantes únicos na demo, 300 cadastros e 100 alunos ativos semanais (ajuste as metas conforme o alcance real).

### Fase 4 — Sustentabilidade (mês 6–12)

Objetivo: manter o projeto vivo, gratuito e independente.

- [ ] **Financiamento coletivo** transparente: GitHub Sponsors / Open Collective só para custos de hospedagem (Supabase + Vercel) e domínio
- [ ] **Governança aberta**: roadmap público (GitHub Projects/Milestones), decisões registradas em Discussões
- [ ] **Mentoria**: dobrar o número de mantenedores (pelo menos 2 pessoas com acesso ao deploy/banco)
- [ ] **Nada de paywall**: funcionalidades podem ser patrocinadas, nunca bloqueadas
- [ ] Retrospectiva trimestral publicada (o que funcionou, o que não, próximos passos)
- [ ] Automatizar: backup do banco, alertas de custo, Dependabot/Renovate, checagem de segredos (gitleaks) na CI

---

## 4. Métricas

**Métrica norte:** lições concluídas por semana.

| Categoria | Métrica | Como medir |
| --- | --- | --- |
| Ativação | % de cadastros que concluem 1 lição em 24 h | Eventos no banco / dashboard admin |
| Retenção | D1, D7, D30 (voltou e fez lição) | `lesson_progress.created_at` |
| Engajamento | Lições/aluno/semana e dias de streak | Consultas SQL periódicas |
| Satisfação | Feedback dos alunos (1 pergunta após a lição) | Formulário simples / NPS |
| Comunidade | Contribuidores únicos/mês, issues respondidas em 72 h | GitHub Insights |
| Alcance | Visitantes únicos, cadastros, stars/forks | Vercel Analytics / GitHub |

**Ritual:** revisão mensal das métricas (30 min) registrada em `docs/metricas/AAAA-MM.md` no repositório.

---

## 5. Riscos e mitigação

| Risco | Mitigação |
| --- | --- |
| Vazamento de dados de alunos | RLS em todas as tabelas + revisão da migração de segurança + nunca commitar chaves + gitleaks na CI |
| Projeto "encostado" por falta de tempo do mantenedor | Documentação de setup, CI verde, issues pequenas e convite ativo a co-mantenedores |
| Custo de infraestrutura | Free tier do Supabase/Vercel nos primeiros meses; medir uso; doações só quando necessário |
| Conteúdo raso ou com erros nos idiomas | Revisão por pares antes de publicar lições; falantes nativos ou professores revisores no comitê; pinyin e tons revisados em especial |
| Promessas de marketing virarem problema | Comunicação honesta: sem números inventados, sem promessa de fluência |
| LGPD / privacidade | Coletar o mínimo (nome, e-mail, progresso), política de privacidade clara, opção de excluir a conta |
| Plágio de conteúdo de terceiros | Lições próprias ou com licença compatível; citar fontes |

---

## 6. Checklist de lançamento público

**Antes de divulgar:**

- [ ] Histórico do Git sem segredos (e-mail/senha de admin antigos, project ref, WhatsApp, URLs internas)
- [ ] Repositório público com `LICENSE` (MIT), README completo e descrição/topics
- [ ] `.env.example` presente e `.env.local` fora do versionamento
- [ ] CI passando (`lint`, tipos, build)
- [ ] Migração de segurança aplicada no Supabase do deploy
- [ ] Senha do admin antigo trocada (ou usuário removido) e chaves do Supabase rotacionadas por garantia
- [ ] Demo pública testada no celular
- [ ] Política de privacidade e canal de contato publicados

**Depois de divulgar:**

- [ ] Responder todos os comentários/issues em até 72 h
- [ ] Registrar feedback em issues com etiqueta `feedback`
- [ ] Publicar retrospectiva do lançamento em 30 dias

---

## 7. Próximos 10 passos (comece por aqui)

1. Recriar o projeto Supabase e rodar as 5 migrações + seed
2. Fazer deploy da versão limpa e configurar um domínio próprio (se quiser)
3. Adicionar CI (testes, lint, tipos, build) no GitHub Actions
4. Gravar um GIF de 15 s e colocar no topo do README
5. Criar uma lição de demonstração pública sem login
6. Divulgar o guia de criação de lições (`docs/PLANO-IDIOMAS.md`) e abrir issues de conteúdo para os 4 idiomas
7. Abrir 10 `good first issues`
8. Convidar 10–20 pessoas para testar e dar feedback antes de divulgar
9. Publicar no Product Hunt / Show HN / Reddit conforme o calendário da Fase 3
10. Marcar a revisão mensal de métricas no calendário

---

*Documento vivo: atualize conforme o projeto evoluir. Sugestões são bem-vindas via issue ou PR.*
