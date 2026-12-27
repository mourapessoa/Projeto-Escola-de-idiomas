-- Seed data: 10 lições iniciantes (4 de inglês, 2 de espanhol, 2 de francês e 2 de mandarim)
-- Todas ensinadas a partir do português. Requer a migração 20261228000000_add_languages.sql.

INSERT INTO lessons (title, slug, description, language, level, "order", duration, published, content) VALUES

-- Lesson 1: Introducing Yourself
(
  'Introduzindo-se',
  'introduzindo-se',
  'Aprenda a se apresentar em inglês de forma natural e confiante.',
  'english',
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
  'english',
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
  'english',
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
  'english',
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
),

-- Lesson 5: Espanhol — Saudações e Apresentações
(
  'Espanhol: Saudações e Apresentações',
  'espanhol-saudacoes-e-apresentacoes',
  'Diga olá, pergunte o nome e apresente-se em espanhol.',
  'spanish',
  'beginner',
  5,
  15,
  true,
  '{
    "objective": "Aprender a cumprimentar, perguntar o nome e se apresentar em espanhol.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Saudações em Espanhol"
      },
      {
        "type": "paragraph",
        "text": "O espanhol é parecido com o português, mas tem expressões próprias para cumprimentar e se apresentar. Repare na pontuação: as perguntas abrem com ¿ e as exclamações com ¡."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "¡Hola!", "meaning": "Olá!", "example": "¡Hola! ¿Cómo estás?"},
          {"word": "Buenos días", "meaning": "Bom dia", "example": "Buenos días, ¿cómo estás?"},
          {"word": "Buenas tardes", "meaning": "Boa tarde", "example": "Buenas tardes, me llamo Ana."},
          {"word": "Buenas noches", "meaning": "Boa noite", "example": "Buenas noches, hasta mañana."},
          {"word": "Me llamo", "meaning": "Meu nome é", "example": "Me llamo Pedro."},
          {"word": "Mucho gusto", "meaning": "Prazer em conhecê-lo", "example": "Mucho gusto, soy Ana."}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frases para se apresentar"
      },
      {
        "type": "list",
        "items": [
          "¿Cómo te llamas? — Como você se chama?",
          "¿De dónde eres? — De onde você é?",
          "Soy de Brasil. — Sou do Brasil.",
          "Encantado / Encantada — Prazer (dito por homem / por mulher)"
        ]
      },
      {
        "type": "example",
        "target": "¡Hola! Me llamo Ana y soy de Brasil.",
        "portuguese": "Olá! Meu nome é Ana e sou do Brasil."
      },
      {
        "type": "example",
        "target": "Mucho gusto, ¿cómo estás?",
        "portuguese": "Prazer em conhecê-lo, como você está?"
      },
      {
        "type": "exercise",
        "question": "Qual expressão você usa ao chegar a um lugar pela manhã?",
        "options": [
          "Buenas noches",
          "Buenos días",
          "Buenas tardes",
          "Hasta luego"
        ],
        "correct": 1
      }
    ]
  }'
),

-- Lesson 6: Espanhol — No Restaurante
(
  'Espanhol: No Restaurante',
  'espanhol-no-restaurante',
  'Peça comida e bebida em espanhol com educação.',
  'spanish',
  'beginner',
  6,
  15,
  true,
  '{
    "objective": "Aprender vocabulário para pedir comida e bebida em um restaurante em espanhol.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "No Restaurante"
      },
      {
        "type": "paragraph",
        "text": "Pedir em espanhol fica fácil com algumas fórmulas de cortesia. Use por favor e gracias para ser educado com garçons e atendentes."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "la carta", "meaning": "o cardápio", "example": "¿Me trae la carta, por favor?"},
          {"word": "la cuenta", "meaning": "a conta", "example": "La cuenta, por favor."},
          {"word": "el menú", "meaning": "o menu", "example": "¿Puedo ver el menú?"},
          {"word": "el agua", "meaning": "a água", "example": "El agua está fría."},
          {"word": "Quisiera", "meaning": "Eu gostaria", "example": "Quisiera un café, por favor."},
          {"word": "la propina", "meaning": "a gorjeta", "example": "¿La propina está incluida?"}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frases úteis"
      },
      {
        "type": "list",
        "items": [
          "¿Qué desea? — O que você deseja?",
          "Para beber... — Para beber...",
          "Soy vegetariano / vegetariana — Sou vegetariano / vegetariana",
          "Está delicioso — Está delicioso"
        ]
      },
      {
        "type": "example",
        "target": "¿Me trae la carta, por favor?",
        "portuguese": "Você me traz o cardápio, por favor?"
      },
      {
        "type": "example",
        "target": "Quisiera una sopa y un vaso de agua.",
        "portuguese": "Eu gostaria de uma sopa e um copo de água."
      },
      {
        "type": "exercise",
        "question": "Como você pede a conta em espanhol?",
        "options": [
          "La cuenta, por favor.",
          "La carta, por favor.",
          "El menú, por favor.",
          "Buenas noches."
        ],
        "correct": 0
      }
    ]
  }'
),

-- Lesson 7: Francês — Saudações e Apresentações
(
  'Francês: Saudações e Apresentações',
  'frances-saudacoes-e-apresentacoes',
  'Cumprimente e apresente-se em francês com expressões do dia a dia.',
  'french',
  'beginner',
  7,
  15,
  true,
  '{
    "objective": "Aprender a cumprimentar, perguntar o nome e se apresentar em francês.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Saudações em Francês"
      },
      {
        "type": "paragraph",
        "text": "Em francês, o cumprimento muda conforme o horário e a formalidade. Para perguntar o nome, use ''Comment tu t''appelles ?'' (informal) ou ''Comment vous appelez-vous ?'' (formal)."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "Bonjour", "meaning": "Olá / Bom dia", "example": "Bonjour, comment ça va ?"},
          {"word": "Bonsoir", "meaning": "Boa noite (ao chegar)", "example": "Bonsoir, madame."},
          {"word": "Bonne nuit", "meaning": "Boa noite (ao dormir)", "example": "Bonne nuit, à demain !"},
          {"word": "Je m''appelle", "meaning": "Meu nome é", "example": "Je m''appelle Ana."},
          {"word": "Enchanté", "meaning": "Prazer em conhecer", "example": "Enchanté, je m''appelle Pedro."},
          {"word": "Comment ça va ?", "meaning": "Como vai você?", "example": "Salut ! Comment ça va ?"}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Frases para se apresentar"
      },
      {
        "type": "list",
        "items": [
          "Salut ! — Oi! (informal)",
          "Comment tu t''appelles ? — Como você se chama? (informal)",
          "Je viens du Brésil. — Eu venho do Brasil.",
          "Au revoir ! — Tchau! / Até logo!"
        ]
      },
      {
        "type": "example",
        "target": "Bonjour ! Je m''appelle Ana et je suis brésilienne.",
        "portuguese": "Olá! Meu nome é Ana e eu sou brasileira."
      },
      {
        "type": "example",
        "target": "Comment ça va ? Je vais très bien, merci !",
        "portuguese": "Como vai você? Eu vou muito bem, obrigado!"
      },
      {
        "type": "exercise",
        "question": "Como você pergunta o nome de alguém de forma informal em francês?",
        "options": [
          "Comment tu t''appelles ?",
          "Comment allez-vous ?",
          "Quel âge as-tu ?",
          "Où habites-tu ?"
        ],
        "correct": 0
      }
    ]
  }'
),

-- Lesson 8: Francês — No Café
(
  'Francês: No Café',
  'frances-no-cafe',
  'Peça um café, um croissant e agradeça em francês.',
  'french',
  'beginner',
  8,
  12,
  true,
  '{
    "objective": "Aprender a pedir comidas e bebidas em um café francês.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "No Café"
      },
      {
        "type": "paragraph",
        "text": "Para pedir com educação, use ''Je voudrais...'' (Eu gostaria de...) e termine com ''s''il vous plaît'' (por favor)."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "un café", "meaning": "um café", "example": "Je voudrais un café, s''il vous plaît."},
          {"word": "un croissant", "meaning": "um croissant", "example": "Je prends un croissant."},
          {"word": "l''eau", "meaning": "a água", "example": "De l''eau, s''il vous plaît."},
          {"word": "Je voudrais", "meaning": "Eu gostaria", "example": "Je voudrais un thé."},
          {"word": "s''il vous plaît", "meaning": "por favor", "example": "Un café, s''il vous plaît."},
          {"word": "Merci beaucoup", "meaning": "Muito obrigado", "example": "Merci beaucoup, madame !"}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Expressões úteis"
      },
      {
        "type": "list",
        "items": [
          "L''addition, s''il vous plaît. — A conta, por favor.",
          "C''est combien ? — Quanto custa?",
          "Je voudrais un thé. — Eu gostaria de um chá.",
          "Bon appétit ! — Bom apetite!"
        ]
      },
      {
        "type": "example",
        "target": "Bonjour, je voudrais un café et un croissant.",
        "portuguese": "Olá, eu gostaria de um café e um croissant."
      },
      {
        "type": "example",
        "target": "L''addition, s''il vous plaît.",
        "portuguese": "A conta, por favor."
      },
      {
        "type": "exercise",
        "question": "Como você pede a conta em um café francês?",
        "options": [
          "L''addition, s''il vous plaît.",
          "Le menu, s''il vous plaît.",
          "Bon appétit !",
          "Je voudrais un croissant."
        ],
        "correct": 0
      }
    ]
  }'
),

-- Lesson 9: Mandarim — Saudações e Apresentações
(
  'Mandarim: Saudações e Apresentações',
  'mandarim-saudacoes-e-apresentacoes',
  'Aprenda a dizer olá, obrigado e seu nome em mandarim, com pinyin.',
  'mandarin',
  'beginner',
  9,
  15,
  true,
  '{
    "objective": "Aprender saudações, agradecer e dizer o próprio nome em mandarim.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Primeiras palavras em Mandarim"
      },
      {
        "type": "paragraph",
        "text": "O mandarim usa caracteres (hanzi) e não separa palavras com espaços. O pinyin, com marcas de tom, ajuda na pronúncia — e você pode responder aos exercícios com caracteres ou pinyin, sem precisar digitar os tons."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "你好", "meaning": "Olá", "romanization": "nǐ hǎo", "example": "你好！", "exampleRomanization": "Nǐ hǎo!"},
          {"word": "谢谢", "meaning": "Obrigado", "romanization": "xièxie", "example": "谢谢！", "exampleRomanization": "Xièxie!"},
          {"word": "再见", "meaning": "Tchau / Até logo", "romanization": "zàijiàn", "example": "再见！", "exampleRomanization": "Zàijiàn!"},
          {"word": "我叫", "meaning": "Eu me chamo", "romanization": "wǒ jiào", "example": "我叫安娜。", "exampleRomanization": "Wǒ jiào Ānnà."},
          {"word": "你叫什么名字", "meaning": "Qual é o seu nome?", "romanization": "nǐ jiào shénme míngzi", "example": "你叫什么名字？", "exampleRomanization": "Nǐ jiào shénme míngzi?"},
          {"word": "很高兴认识你", "meaning": "Prazer em conhecê-lo", "romanization": "hěn gāoxìng rènshi nǐ", "example": "很高兴认识你！", "exampleRomanization": "Hěn gāoxìng rènshi nǐ!"}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Diálogo de apresentação"
      },
      {
        "type": "list",
        "items": [
          "nǐ hǎo (你好) — olá",
          "xièxie (谢谢) — obrigado",
          "zàijiàn (再见) — tchau / até logo",
          "wǒ (我) — eu; nǐ (你) — você"
        ]
      },
      {
        "type": "example",
        "target": "你好！你叫什么名字？",
        "targetRomanization": "Nǐ hǎo! Nǐ jiào shénme míngzi?",
        "portuguese": "Olá! Qual é o seu nome?"
      },
      {
        "type": "example",
        "target": "我叫安娜。很高兴认识你！",
        "targetRomanization": "Wǒ jiào Ānnà. Hěn gāoxìng rènshi nǐ!",
        "portuguese": "Eu me chamo Ana. Prazer em conhecê-lo!"
      },
      {
        "type": "exercise",
        "question": "Qual é a forma correta de perguntar o nome de alguém em mandarim?",
        "options": [
          "你叫什么名字？",
          "我叫安娜。",
          "很高兴认识你！",
          "再见！"
        ],
        "correct": 0
      }
    ]
  }'
),

-- Lesson 10: Mandarim — Números e Compras
(
  'Mandarim: Números e Compras',
  'mandarim-numeros-e-compras',
  'Conte de um a cinco e pergunte os preços em mandarim.',
  'mandarin',
  'beginner',
  10,
  15,
  true,
  '{
    "objective": "Aprender os números de um a cinco e frases para perguntar preços em mandarim.",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Números de 1 a 5"
      },
      {
        "type": "paragraph",
        "text": "Os números em mandarim são simples e muito usados no dia a dia. Lembre-se: você pode responder usando caracteres ou pinyin, com ou sem tons."
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "一", "meaning": "um (1)", "romanization": "yī", "example": "我要一杯茶。", "exampleRomanization": "Wǒ yào yī bēi chá."},
          {"word": "二", "meaning": "dois (2)", "romanization": "èr", "example": "二加三等于五。", "exampleRomanization": "Èr jiā sān děngyú wǔ."},
          {"word": "三", "meaning": "três (3)", "romanization": "sān", "example": "我要三杯茶。", "exampleRomanization": "Wǒ yào sān bēi chá."},
          {"word": "四", "meaning": "quatro (4)", "romanization": "sì", "example": "我有四本书。", "exampleRomanization": "Wǒ yǒu sì běn shū."},
          {"word": "五", "meaning": "cinco (5)", "romanization": "wǔ", "example": "五块钱。", "exampleRomanization": "Wǔ kuài qián."}
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Perguntando o preço"
      },
      {
        "type": "vocabulary",
        "items": [
          {"word": "多少钱", "meaning": "Quanto custa?", "romanization": "duōshao qián", "example": "这个多少钱？", "exampleRomanization": "Zhège duōshao qián?"},
          {"word": "我要", "meaning": "Eu quero", "romanization": "wǒ yào", "example": "我要这个。", "exampleRomanization": "Wǒ yào zhège."},
          {"word": "太贵了", "meaning": "Muito caro", "romanization": "tài guì le", "example": "太贵了！", "exampleRomanization": "Tài guì le!"}
        ]
      },
      {
        "type": "list",
        "items": [
          "yī (一) — um; èr (二) — dois; sān (三) — três",
          "sì (四) — quatro; wǔ (五) — cinco",
          "zhège (这个) — este / isto",
          "kuài (块) — unidade monetária (yuan)"
        ]
      },
      {
        "type": "example",
        "target": "一加一等于二。",
        "targetRomanization": "Yī jiā yī děngyú èr.",
        "portuguese": "Um mais um é igual a dois."
      },
      {
        "type": "example",
        "target": "这个多少钱？",
        "targetRomanization": "Zhège duōshao qián?",
        "portuguese": "Quanto custa isto?"
      },
      {
        "type": "exercise",
        "question": "Como você pergunta \"Quanto custa isto?\" em mandarim?",
        "options": [
          "这个多少钱？",
          "我要这个。",
          "太贵了！",
          "你叫什么名字？"
        ],
        "correct": 0
      }
    ]
  }'
)
ON CONFLICT (slug) DO NOTHING;
