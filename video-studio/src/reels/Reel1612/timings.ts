// speedScaled: 1.08
import type { SafeCaptionLine } from "../../components/SafeZoneCaptions";

export const REEL_16_12_FPS = 30;
export const REEL_16_12_DURATION_FRAMES = 743;

export const REEL_16_12_LINES: SafeCaptionLine[] = [
  {
    "id": 1,
    "scene": "hook_a",
    "caption": "80 jogos salvos não é organização.",
    "highlightWords": [
      "80",
      "organização"
    ],
    "start": 0.0,
    "end": 2.444
  },
  {
    "id": 2,
    "scene": "hook_b",
    "caption": "É bagunça com nome bonito.",
    "highlightWords": [
      "bagunça"
    ],
    "start": 2.741,
    "end": 4.222
  },
  {
    "id": 3,
    "scene": "pain_a",
    "caption": "Ter muitos jogos não é o problema.",
    "highlightWords": [
      "problema"
    ],
    "start": 4.667,
    "end": 6.519
  },
  {
    "id": 4,
    "scene": "pain_b",
    "caption": "Perder tempo procurando o que vai jogar na hora de apostar, é.",
    "highlightWords": [
      "perder",
      "tempo",
      "procurando"
    ],
    "start": 6.815,
    "end": 10.148
  },
  {
    "id": 5,
    "scene": "groups_a",
    "caption": "Eu separo seus jogos em grupos do seu jeito:",
    "highlightWords": [
      "grupos",
      "jeito"
    ],
    "start": 10.37,
    "end": 12.667
  },
  {
    "id": 6,
    "scene": "groups_b",
    "caption": "por estratégia, por concurso ou pelo bolão da firma.",
    "highlightWords": [
      "estratégia",
      "concurso",
      "bolão"
    ],
    "start": 12.704,
    "end": 15.407
  },
  {
    "id": 7,
    "scene": "send_caixa",
    "caption": "Na hora de apostar, você escolhe o grupo e leva tudo pronto pro site da Caixa em segundos.",
    "highlightWords": [
      "grupo",
      "pronto",
      "Caixa",
      "segundos"
    ],
    "start": 15.778,
    "end": 20.63
  },
  {
    "id": 8,
    "scene": "cta",
    "caption": "Cria sua conta grátis e organiza seus jogos. Link na bio.",
    "highlightWords": [
      "conta",
      "grátis",
      "bio"
    ],
    "start": 20.815,
    "end": 24.074
  }
];

// Scene frame boundaries (exact sync with ElevenLabs Marcus 1.08x timestamps)
export const SCENE_16_12_TIMINGS = {
  s1Start: 0,
  s1End: 133,
  s2Start: 133,
  s2End: 308,
  s3Start: 308,
  s3End: 468,
  s4Start: 468,
  s4End: 622,
  s5Start: 622,
  s5End: 743,
  s1BaguncaFrame: 87,
  s2PerderFrame: 69,
  s3EstrategiaFrame: 74,
  s3ConcursoFrame: 97,
  s3BolaoFrame: 130,
  s4GrupoFrame: 41,
  s4CaixaFrame: 100,
} as const;
