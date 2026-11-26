const img = (seed) => ({ uri: `https://picsum.photos/seed/${seed}/600/420` });

export const categories = [
  { id: "Yoga", subtitle: "Movimento e equilíbrio", image: img("aurela-yoga") },
  { id: "Meditação", subtitle: "Presença e tranquilidade", image: img("aurela-med") },
  { id: "Respiração", subtitle: "Uma pausa para você", image: img("aurela-breath") },
  { id: "Autocuidado", subtitle: "Cuide do seu bem-estar", image: img("aurela-care") },
];

export const courses = [
  { id: "1", title: "Mindfulness no Caos", instructor: "Clara Mendes", minutes: 20, category: "Meditação", image: img("aurela-mind"), progress: 0.7, popular: true,
    description: "Acalme a mente e volte ao presente com uma prática guiada de atenção plena. Observe a respiração e acolha seus pensamentos, sem julgamentos." },
  { id: "2", title: "Respiração Diária", instructor: "Lucas Lima", minutes: 10, category: "Respiração", image: img("aurela-sunrise"), progress: 0.3, popular: false,
    description: "Uma prática curta de respiração para começar ou encerrar o dia com calma." },
  { id: "3", title: "Aliviando a Ansiedade", instructor: "Dra. Sofia Ramos", minutes: 15, category: "Meditação", image: img("aurela-stones"), progress: 0, popular: true,
    description: "Técnicas simples para reduzir a ansiedade e reencontrar o equilíbrio." },
  { id: "4", title: "Saudação ao Sol Completa", instructor: "Mateus Silva", minutes: 25, category: "Yoga", image: img("aurela-sun"), progress: 0, popular: true,
    description: "Sequência completa de saudação ao sol para despertar corpo e mente." },
  { id: "5", title: "Flow Matinal Suave", instructor: "Amanda Costa", minutes: 15, category: "Yoga", image: img("aurela-flow"), progress: 0, popular: false,
    description: "Um flow leve para acordar o corpo com gentileza." },
  { id: "6", title: "Conexão com a Respiração", instructor: "Davi Santos", minutes: 10, category: "Respiração", image: img("aurela-connect"), progress: 0, popular: false,
    description: "Foque na respiração e crie uma conexão profunda com o presente." },
  { id: "7", title: "Introdução à Presença", instructor: "Sofia Mendes", minutes: 20, category: "Meditação", image: img("aurela-presence"), progress: 0, popular: false,
    description: "Primeiros passos para cultivar presença no dia a dia." },
  { id: "8", title: "Ritual de Sono Profundo", instructor: "Thiago Lima", minutes: 30, category: "Autocuidado", image: img("aurela-sleep"), progress: 0, popular: false,
    description: "Um ritual noturno para desacelerar e dormir melhor." },
  { id: "9", title: "Despertar do Corpo", instructor: "Amanda Costa", minutes: 12, category: "Yoga", image: img("aurela-wake"), progress: 0, popular: false,
    description: "Alongamentos suaves para despertar cada parte do corpo." },
];
