-- Seed data: 4 beginner English lessons

INSERT INTO lessons (title, slug, description, level, "order", duration, published, content) VALUES

-- Lesson 1: Introducing Yourself
(
  'Introduzindo-se',
  'introduzindo-se',
  'Aprenda a se apresentar em inglês de forma natural e confiante.',
  'beginner',
  1,
  15,
  true,
  '{
    "objective": "Aprender a se apresentar, dizer seu nome e cumprimentar alguém pela primeira vez.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Apresentações Básicas"
      },
      {
        "type": "paragraph",
        "text": "Em inglês, se apresentar é uma das primeiras habilidades que você precisa. Vamos aprender as frases mais comuns para se apresentar em situações do dia a dia."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "My name is...", "meaning": "Meu nome é...", "example": "My name is Maria."},
          {"word": "I am from...", "meaning": "Eu sou de...", "example": "I am from Brazil."},
          {"word": "Nice to meet you", "meaning": "Prazer em conhecê-lo", "example": "Hi, I am John. Nice to meet you!"},
          {"word": "How are you?", "meaning": "Como vai você?", "example": "Hello! How are you?"}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Exemplos Práticos"
      },
      {
        "type": "example",
        "english": "Hello! My name is Ana. I am from São Paulo. Nice to meet you!",
        "portuguese": "Olá! Meu nome é Ana. Sou de São Paulo. Prazer em conhecê-lo!"
      },
      {
        "type": "example",
        "english": "Hi, I am Pedro. I am from Rio de Janeiro. How are you?",
        "portuguese": "Oi, eu sou Pedro. Sou do Rio de Janeiro. Como vai?"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Estrutura da Apresentação"
      },
      {
        "type": "list",
        "items": [
          "1. Cumprimento: Hello / Hi",
          "2. Nome: My name is... / I am...",
          "3. Origem: I am from...",
          "4. Cortesia: Nice to meet you / Pleased to meet you"
        ]
      },
      {
        "type": "paragraph",
        "text": "Dica: Em inglês informal, você pode dizer \"I am\" ao invés de \"My name is\". Ambas as formas são corretas!"
      },
      {
        "type": "exercise",
        "question": "Como você diria \"Meu nome é João\" em inglês?",
        "options": [
          "My name is João.",
          "I am name João.",
          "Me name João.",
          "My is João."
        ],
        "correct": 0
      }
    ]
  }'
),

-- Lesson 2: Greetings
(
  'Saudações',
  'saudacoes',
  'Hello, Hi, Good morning — saiba quando usar cada saudação em inglês.',
  'beginner',
  2,
  12,
  true,
  '{
    "objective": "Dominar as diferentes formas de saudação em inglês e saber quando usar cada uma.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Saudações no Dia a Dia"
      },
      {
        "type": "paragraph",
        "text": "Em inglês, existem várias formas de cumprimentar alguém. A escolha depende do horário do dia, do nível de formalidade e do relacionamento com a pessoa."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "Hello", "meaning": "Olá (formal e informal)", "example": "Hello, how are you?"},
          {"word": "Hi", "meaning": "Oi (informal)", "example": "Hi, what is up?"},
          {"word": "Good morning", "meaning": "Bom dia (até o meio-dia)", "example": "Good morning, Mrs. Smith!"},
          {"word": "Good afternoon", "meaning": "Boa tarde (meio-dia às 18h)", "example": "Good afternoon, how can I help you?"},
          {"word": "Good evening", "meaning": "Boa noite (após as 18h)", "example": "Good evening, ladies and gentlemen."},
          {"word": "Good night", "meaning": "Boa noite (despedida)", "example": "Good night, see you tomorrow!"}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Como vai? (How are you?)"
      },
      {
        "type": "list",
        "ordered": false,
        "items": [
          "How are you? — Como vai você? (neutro)",
          "How are you doing? — Como você está? (informal)",
          "How is it going? — Como vai tudo? (informal)",
          "What is up? — O que há de novo? (muito informal)"
        ]
      },
      {
        "type": "example",
        "english": "A: Good morning! How are you doing?\nB: I am fine, thank you! And you?",
        "portuguese": "A: Bom dia! Como você está?\nB: Estou bem, obrigado! E você?"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Respostas Comuns"
      },
      {
        "type": "list",
        "items": [
          "I am fine, thank you. — Estou bem, obrigado.",
          "I am good. — Estou bem.",
          "Not bad. — Não vai mal.",
          "Could be better. — Poderia ser melhor."
        ]
      },
      {
        "type": "exercise",
        "question": "Qual saudação é mais apropriada para usar às 10h da manhã?",
        "options": [
          "Good night",
          "Good morning",
          "Good evening",
          "Good afternoon"
        ],
        "correct": 1
      }
    ]
  }'
),

-- Lesson 3: Where Are You From?
(
  'De onde você é?',
  'de-onde-voce-e',
  'Países, nacionalidades e como falar de onde você vem em inglês.',
  'beginner',
  3,
  18,
  true,
  '{
    "objective": "Aprender a falar de sua origem, nacionalidade e país em inglês.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Falando de sua Origem"
      },
      {
        "type": "paragraph",
        "text": "Quando alguém pergunta de onde você é, existem diferentes formas de responder em inglês. Vamos aprender as mais comuns."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "Where are you from?", "meaning": "De onde você é?", "example": "Where are you from? I am from Brazil."},
          {"word": "I come from...", "meaning": "Eu venho de...", "example": "I come from Argentina."},
          {"word": "I was born in...", "meaning": "Eu nasci em...", "example": "I was born in São Paulo."},
          {"word": "nationality", "meaning": "nacionalidade", "example": "I am Brazilian."}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Países e Nacionalidades"
      },
      {
        "type": "list",
        "items": [
          "Brazil → Brazilian (brasileiro)",
          "United States → American (americano)",
          "England → English (inglês)",
          "France → French (francês)",
          "Germany → German (alemão)",
          "Japan → Japanese (japonês)",
          "Spain → Spanish (espanhol)",
          "Italy → Italian (italiano)"
        ]
      },
      {
        "type": "example",
        "english": "A: Where are you from?\nB: I am from Brazil. I am Brazilian.",
        "portuguese": "A: De onde você é?\nB: Sou do Brasil. Sou brasileiro."
      },
      {
        "type": "example",
        "english": "A: Were you born in Rio?\nB: No, I was born in São Paulo, but I live in Rio now.",
        "portuguese": "A: Você nasceu no Rio?\nB: Não, nasci em São Paulo, mas moro no Rio agora."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Países em Inglês"
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "Brazil", "meaning": "Brasil"},
          {"word": "United States", "meaning": "Estados Unidos"},
          {"word": "England", "meaning": "Inglaterra"},
          {"word": "Canada", "meaning": "Canadá"},
          {"word": "Australia", "meaning": "Austrália"},
          {"word": "Germany", "meaning": "Alemanha"}
        ]
      },
      {
        "type": "exercise",
        "question": "Como você perguntaria a nacionalidade de alguém?",
        "options": [
          "Where are you from?",
          "What is your country?",
          "Which nation are you?",
          "Where do you live?"
        ],
        "correct": 0
      }
    ]
  }'
),

-- Lesson 4: Daily Routine
(
  'Rotina Diária',
  'rotina-diaria',
  'Vocabulário essencial para descrever seu dia a dia em inglês.',
  'beginner',
  4,
  20,
  true,
  '{
    "objective": "Aprender vocabulário para descrever atividades do dia a dia e falar sobre sua rotina em inglês.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Sua Rotina em Inglês"
      },
      {
        "type": "paragraph",
        "text": "Falar sobre sua rotina diária é uma das primeiras coisas que você precisa saber em inglês. Vamos aprender vocabulário essencial para o dia a dia."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "I wake up", "meaning": "Eu acordo", "example": "I wake up at 7 AM."},
          {"word": "I get up", "meaning": "Eu levanto da cama", "example": "I get up and take a shower."},
          {"word": "I have breakfast", "meaning": "Eu tomo café da manhã", "example": "I have breakfast at 8 AM."},
          {"word": "I go to work/school", "meaning": "Eu vou para o trabalho/escola", "example": "I go to work at 9 AM."},
          {"word": "I have lunch", "meaning": "Eu almoço", "example": "I have lunch at noon."},
          {"word": "I come home", "meaning": "Eu chego em casa", "example": "I come home at 6 PM."},
          {"word": "I have dinner", "meaning": "Eu janto", "example": "I have dinner at 8 PM."},
          {"word": "I go to bed", "meaning": "Eu vou dormir", "example": "I go to bed at 11 PM."}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Exemplo de Rotina"
      },
      {
        "type": "paragraph",
        "text": "Veja como descrever uma rotina completa:"
      },
      {
        "type": "example",
        "english": "I wake up at 7 AM. I get up and take a shower. I have breakfast at 8 AM. I go to work at 9 AM. I have lunch at noon. I come home at 6 PM. I have dinner at 8 PM. I watch TV and go to bed at 11 PM.",
        "portuguese": "Eu acordo às 7h. Levanto e tomo banho. Tomo café da manhã às 8h. Vou trabalhar às 9h. Almoço ao meio-dia. Chego em casa às 18h. Janto às 20h. Assisto TV e vou dormir às 23h."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Atividades Comuns"
      },
      {
        "type": "list",
        "items": [
          "take a shower — tomar banho",
          "brush my teeth — escovar os dentes",
          "get dressed — me vestir",
          "check my emails — checar meus emails",
          "cook dinner — preparar o jantar",
          "watch TV — assistir TV",
          "read a book — ler um livro",
          "exercise — fazer exercício"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Expressões de Tempo"
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "in the morning", "meaning": "de manhã"},
          {"word": "in the afternoon", "meaning": "à tarde"},
          {"word": "in the evening", "meaning": "à noite"},
          {"word": "at night", "meaning": "durante a noite"},
          {"word": "every day", "meaning": "todo dia"},
          {"word": "on weekdays", "meaning": "durante a semana"}
        ]
      },
      {
        "type": "exercise",
        "question": "Como você diria \"Eu acordo às 7h\" em inglês?",
        "options": [
          "I wake up at 7 AM.",
          "I wake in 7 AM.",
          "I am wake up at 7.",
          "I wake up on 7 AM."
        ],
        "correct": 0
      }
    ]
  }'
);
