// Dra. Maíra Mourão - Harmonização Facial Premium Data
// BH - CRBM-MG

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é o seu principal objetivo com a Harmonização Facial?",
    options: [
      "Suavizar linhas de expressão (Olhar descansado e jovial)",
      "Definir o contorno do rosto (Mandíbula, queixo ou malar marcados)",
      "Aumentar ou desenhar os lábios (Naturalidade, hidratação e contorno)",
      "Melhorar a harmonia geral do rosto sem perder minhas características originais"
    ]
  },
  {
    id: 2,
    question: "Qual é a sua principal preocupação em relação aos procedimentos?",
    options: [
      "Ficar com um resultado artificial ou 'exagerado'",
      "Sentir dor ou desconforto durante o procedimento",
      "Falta de clareza sobre os produtos e segurança das técnicas",
      "Não saber exatamente o que meu rosto realmente precisa"
    ]
  },
  {
    id: 3,
    question: "Você já realizou algum procedimento injetável (como Botox ou Preenchimento)?",
    options: [
      "Sim, realizo regularmente e adoro os resultados",
      "Sim, mas já faz bastante tempo",
      "Nunca realizei, esta seria a minha primeira experiência"
    ]
  },
  {
    id: 4,
    question: "Para quando você deseja realizar a sua avaliação e procedimento?",
    options: [
      "O quanto antes (Esta semana ou na próxima)",
      "Ainda este mês",
      "Estou pesquisando e planejando para os próximos meses"
    ]
  }
];

export const EXPERT_INFO = {
  name: "Dra. Maíra Mourão",
  profession: "Harmonização Facial",
  address: "Belo Horizonte, BH - CRBM-MG",
  whatsappUrl: "https://api.whatsapp.com/message/MRN7DMDLPQZXK1?autoload=1&app_absent=0",
  instagramUrl: "https://www.instagram.com/dramairamourao/reels/",
  
  // Hero and expert high resolution photos
  mainHeroImage: "https://i.imgur.com/KS65Ttp.png", // Principal da expert
  secondaryHeroImage: "https://i.imgur.com/hvogyvU.png", // Bastidores / Autoridade
};

// GALERIA DE PROVAS SOCIAIS (ANTES E DEPOIS / RESULTADOS EM GRID)
// Deixada pronta e organizada para que o usuário possa adicionar ou remover links de imagem facilmente.
export const PROVAS_SOCIAIS = [
  {
    id: 1,
    url: "https://i.imgur.com/4lVCsnL.png",
    alt: "Resultado de Harmonização Facial Natural - Dra. Maíra Mourão"
  },
  {
    id: 2,
    url: "https://i.imgur.com/e6LIkeI.png",
    alt: "Procedimento Facial de Alta Precisão - Belo Horizonte"
  },
  {
    id: 3,
    url: "https://i.imgur.com/772kida.png",
    alt: "Lábios Definidos e Naturais - Dra. Maíra Mourão"
  },
  {
    id: 4,
    url: "https://i.imgur.com/VPyuTTx.png",
    alt: "Preenchimento e Harmonização Elegante"
  }
  // Você pode colar mais links de "Antes e Depois" ou resultados aqui seguindo a mesma estrutura:
  //, { id: 5, url: "https://i.imgur.com/...png", alt: "..." }
];

// GALERIA "HARMONIZAÇÃO DE CORAÇÃO" (💚)
// Fotos focadas em detalhes, carinho, e processos que transmitem afeto e técnica refinada
export const HARMONIZACAO_DE_CORACAO = [
  {
    id: 1,
    url: "https://i.imgur.com/rLCZv9z.png",
    caption: "Cuidado individualizado com sensibilidade"
  },
  {
    id: 2,
    url: "https://i.imgur.com/NqcSFaN.png",
    caption: "Técnica refinada voltada para o seu bem-estar"
  },
  {
    id: 3,
    url: "https://i.imgur.com/iEmovwf.png",
    caption: "Segurança clínica e acolhimento humano"
  },
  {
    id: 4,
    url: "https://i.imgur.com/aCte79n.png",
    caption: "A arte de realçar a sua beleza natural"
  },
  {
    id: 5,
    url: "https://i.imgur.com/KGKoicO.png",
    caption: "Cada detalhe planejado com amor"
  }
  // Adicione novos links de Harmonização de Coração aqui:
];

// ÁREA DE COMENTÁRIOS E FEEDBACKS DE PACIENTES (Testemunhos / Prints de WhatsApp)
export const COMENTARIOS_PACIENTES = [
  {
    id: 1,
    url: "https://i.imgur.com/y9poQ4X.png",
    alt: "Depoimento de Paciente Satisfeita 1"
  },
  {
    id: 2,
    url: "https://i.imgur.com/7B1ev5Y.png",
    alt: "Depoimento de Paciente Satisfeita 2"
  },
  {
    id: 3,
    url: "https://i.imgur.com/uZuOOL4.png",
    alt: "Depoimento de Paciente Satisfeita 3"
  },
  {
    id: 4,
    url: "https://i.imgur.com/tvntdUU.png",
    alt: "Depoimento de Paciente Satisfeita 4"
  }
  // Adicione novas imagens de prints ou feedbacks aqui:
];

// DIFERENCIAIS DA DRA. MAÍRA (Por que confiar)
export const DIFERENCIAIS = [
  {
    title: "Avaliação 100% Honesta",
    description: "Eu não crio necessidades artificiais. Indico apenas o que trará real harmonia e rejuvenescimento natural para a sua estrutura facial."
  },
  {
    title: "Atendimento Exclusivo comigo",
    description: "Do planejamento inicial à aplicação e acompanhamento pós-procedimento, todo o seu processo é realizado diretamente por mim."
  },
  {
    title: "Clareza & Segurança Máxima",
    description: "Você saberá exatamente o que está sendo aplicado, as marcas premium utilizadas e o que esperar de cada etapa, com total tranquilidade."
  },
  {
    title: "Naturalidade em Primeiro Lugar",
    description: "Minha filosofia de trabalho foca no resgate da autoestima sem exageros ou transformações radicais que descaracterizam quem você é."
  },
  {
    title: "Conforto no Procedimento",
    description: "Uso de técnicas anestésicas modernas e fluxo planejado para que sua sessão seja totalmente confortável e praticamente indolor."
  }
];

// PASSOS DA PRIMEIRA CONSULTA
export const PASSOS_CONSULTA = [
  {
    step: "01",
    title: "Contato no WhatsApp",
    description: "Clique em qualquer botão para abrir nossa conversa. Minha equipe fará um breve acolhimento para entender o seu desejo."
  },
  {
    step: "02",
    title: "Agendamento da Consulta",
    description: "Escolheremos o melhor dia e horário na nossa agenda exclusiva em Belo Horizonte para sua consulta de avaliação detalhada."
  },
  {
    step: "03",
    title: "Avaliação & Planejamento",
    description: "Em consultório, analisamos a sua musculatura, proporções faciais e criamos um plano sob medida, focado no seu objetivo e segurança."
  }
];
