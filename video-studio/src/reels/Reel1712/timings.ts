// speedScaled: 1.08
export interface CaptionLine {
  id: number;
  scene: string;
  caption: string;
  start: number;
  end: number;
  highlightWords?: string[];
}

export const REEL_17_12_FPS = 30;
export const REEL_17_12_DURATION_FRAMES = 1386;

export const REEL_17_12_LINES: CaptionLine[] = [
  {
    "id": 1,
    "scene": "hook_a",
    "caption": "Tem gente que só joga nas dezenas que mais saíram.",
    "highlightWords": [
      "mais",
      "saíram"
    ],
    "start": 0.0,
    "end": 2.667
  },
  {
    "id": 2,
    "scene": "hook_b",
    "caption": "Tem gente que só joga nas atrasadas.",
    "highlightWords": [
      "atrasadas"
    ],
    "start": 3.037,
    "end": 5.407
  },
  {
    "id": 3,
    "scene": "hook_c",
    "caption": "Os dois estão apostando tudo num palpite só.",
    "highlightWords": [
      "tudo",
      "palpite",
      "só"
    ],
    "start": 5.481,
    "end": 8.222
  },
  {
    "id": 4,
    "scene": "heat_intro",
    "caption": "Eu olho os últimos concursos e separo as dezenas em quatro grupos.",
    "highlightWords": [
      "quatro",
      "grupos"
    ],
    "start": 8.296,
    "end": 11.778
  },
  {
    "id": 5,
    "scene": "heat_quentes",
    "caption": "Quentes, que saíram bastante.",
    "highlightWords": [
      "Quentes"
    ],
    "start": 11.815,
    "end": 13.778
  },
  {
    "id": 6,
    "scene": "heat_neutras",
    "caption": "Neutras, na média.",
    "highlightWords": [
      "Neutras"
    ],
    "start": 13.852,
    "end": 15.333
  },
  {
    "id": 7,
    "scene": "heat_atrasadas",
    "caption": "Atrasadas, que não aparecem faz tempo.",
    "highlightWords": [
      "Atrasadas"
    ],
    "start": 15.407,
    "end": 17.778
  },
  {
    "id": 8,
    "scene": "heat_frias",
    "caption": "E frias, que quase não deram as caras.",
    "highlightWords": [
      "frias"
    ],
    "start": 17.815,
    "end": 20.296
  },
  {
    "id": 9,
    "scene": "result_a",
    "caption": "Na Lotofácil saem 15 das 25 dezenas.",
    "highlightWords": [
      "15",
      "25"
    ],
    "start": 20.333,
    "end": 23.333
  },
  {
    "id": 10,
    "scene": "result_b",
    "caption": "Um resultado quase nunca vem só de quentes ou só de atrasadas.",
    "highlightWords": [
      "quentes",
      "atrasadas"
    ],
    "start": 23.37,
    "end": 27.037
  },
  {
    "id": 11,
    "scene": "result_c",
    "caption": "Vem misturado.",
    "highlightWords": [
      "misturado"
    ],
    "start": 27.074,
    "end": 28.0
  },
  {
    "id": 12,
    "scene": "gen_a",
    "caption": "Então eu monto o seu jogo misturando os quatro grupos, na proporção certa.",
    "highlightWords": [
      "quatro",
      "grupos",
      "proporção"
    ],
    "start": 28.111,
    "end": 31.852
  },
  {
    "id": 13,
    "scene": "gen_b",
    "caption": "E ainda dou uma nota de 0 a 100 pra você ver o quanto ele seguiu a estratégia.",
    "highlightWords": [
      "nota",
      "0",
      "100",
      "estratégia"
    ],
    "start": 31.877,
    "end": 35.852
  },
  {
    "id": 14,
    "scene": "honest_a",
    "caption": "Sorteio é sorteio, nenhuma dezena tem mais chance que outra.",
    "highlightWords": [
      "Sorteio",
      "sorteio"
    ],
    "start": 36.0,
    "end": 38.963
  },
  {
    "id": 15,
    "scene": "honest_b",
    "caption": "A diferença é que você para de jogar no impulso e passa a jogar com critério.",
    "highlightWords": [
      "impulso",
      "critério"
    ],
    "start": 39.0,
    "end": 43.259
  },
  {
    "id": 16,
    "scene": "cta",
    "caption": "Testa a Tendência Histórica. Link na bio.",
    "highlightWords": [
      "Tendência",
      "Histórica",
      "bio"
    ],
    "start": 43.37,
    "end": 45.556
  }
];

// Scene frame boundaries (exact sync with ElevenLabs Marcus 1.08x timestamps)
export const SCENE_17_12_TIMINGS = {
  s1Start: 0,
  s1End: 248,
  s2Start: 248,
  s2End: 609,
  s3Start: 609,
  s3End: 842,
  s4Start: 842,
  s4End: 1078,
  s5Start: 1078,
  s5End: 1299,
  s6Start: 1299,
  s6End: 1386,
  s1AtrasadasFrame: 88,
  s1PalpiteFrame: 161,
  s2Groups: [104, 166, 212, 284] as readonly [number, number, number, number],
  s3MisturadoFrame: 200,
  s4ScoreFrame: 111,
  s5CriterioFrame: 89,
} as const;
