export interface CaptionLine {
  id: number;
  scene: string;
  caption: string;
  start: number;
  end: number;
  highlightWords?: string[];
}

export const REEL_12_12_FPS = 30;
export const REEL_12_12_DURATION_FRAMES = 1394;

export const REEL_12_12_LINES: CaptionLine[] = [
  {
    "id": 1,
    "scene": "hook",
    "caption": "Se você gera vários jogos e deixa tudo no aleatório, pode estar cometendo um erro.",
    "highlightWords": [
      "aleatório",
      "erro"
    ],
    "start": 0.0,
    "end": 5.04
  },
  {
    "id": 2,
    "scene": "hook_punch",
    "caption": "Porque aleatório não significa variedade.",
    "highlightWords": [
      "não",
      "variedade"
    ],
    "start": 5.12,
    "end": 8.24
  },
  {
    "id": 3,
    "scene": "problem_random",
    "caption": "Você pode gerar 10, 20, 30 jogos e acabar repetindo características muito parecidas entre eles.",
    "highlightWords": [
      "10,",
      "20,",
      "30",
      "repetindo",
      "parecidas"
    ],
    "start": 8.48,
    "end": 15.2
  },
  {
    "id": 4,
    "scene": "turn_trevin",
    "caption": "É por isso que eu não trabalho de um jeito só.",
    "highlightWords": [
      "não",
      "jeito",
      "só"
    ],
    "start": 15.28,
    "end": 17.76
  },
  {
    "id": 5,
    "scene": "five_strategies",
    "caption": "Eu tenho cinco estratégias diferentes para montar seus jogos.",
    "highlightWords": [
      "cinco",
      "estratégias"
    ],
    "start": 17.8,
    "end": 21.28
  },
  {
    "id": 6,
    "scene": "strat_1",
    "caption": "Posso buscar equilíbrio estatístico,",
    "highlightWords": [
      "equilíbrio",
      "estatístico"
    ],
    "start": 21.36,
    "end": 23.28
  },
  {
    "id": 7,
    "scene": "strat_2",
    "caption": "controlar a repetição de números do último concurso,",
    "highlightWords": [
      "repetição",
      "último",
      "concurso"
    ],
    "start": 23.48,
    "end": 26.24
  },
  {
    "id": 8,
    "scene": "strat_3",
    "caption": "analisar tendências recentes",
    "highlightWords": [
      "tendências",
      "recentes"
    ],
    "start": 26.32,
    "end": 27.84
  },
  {
    "id": 9,
    "scene": "strat_4",
    "caption": "ou até procurar padrões semelhantes aos que já apareceram em sorteios anteriores.",
    "highlightWords": [
      "padrões",
      "semelhantes"
    ],
    "start": 28.08,
    "end": 32.56
  },
  {
    "id": 10,
    "scene": "compare",
    "caption": "Cada estratégia olha para os números de um jeito diferente.",
    "highlightWords": [
      "jeito",
      "diferente"
    ],
    "start": 32.64,
    "end": 35.84
  },
  {
    "id": 11,
    "scene": "batch_logic",
    "caption": "Porque se você vai fazer vários jogos, faz muito mais sentido dar uma lógica ao conjunto do que simplesmente jogar números aleatórios.",
    "highlightWords": [
      "lógica",
      "conjunto"
    ],
    "start": 35.92,
    "end": 43.52
  },
  {
    "id": 12,
    "scene": "cta",
    "caption": "Eu sou o Trevin. Me segue pra mais dicas.",
    "highlightWords": [
      "Trevin",
      "segue"
    ],
    "start": 43.56,
    "end": 45.92
  }
];

// Scene frame boundaries (exact sync with ElevenLabs Marcus timestamps)
export const SCENE_TIMINGS = {
  s1Start: 0,
  s1End: 251,
  s2Start: 251,
  s2End: 457,
  s3Start: 457,
  s3End: 640,
  s4Start: 640,
  s4End: 978,
  s5Start: 978,
  s5End: 1076,
  s6Start: 1076,
  s6End: 1306,
  s7Start: 1306,
  s7End: 1394,
  s1PunchFrame: 150,
  s3ListFrame: 73,
  s4Cuts: [0, 61, 148, 199] as readonly [number, number, number, number],
} as const;
