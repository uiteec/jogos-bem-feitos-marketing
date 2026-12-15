// speedScaled: 1.08
import type { SafeCaptionLine } from "../../components/SafeZoneCaptions";

export const REEL_14_12_FPS = 30;
export const REEL_14_12_DURATION_FRAMES = 763;

export const REEL_14_12_LINES: SafeCaptionLine[] = [
  {
    "id": 1,
    "scene": "hook",
    "caption": "Por que repetir dezenas do concurso anterior não é chute.",
    "highlightWords": [
      "repetir",
      "dezenas",
      "chute"
    ],
    "start": 0.0,
    "end": 3.222
  },
  {
    "id": 2,
    "scene": "strategy",
    "caption": "A Repetição Equilibrada reproduz uma técnica de fechamento real.",
    "highlightWords": [
      "Repetição",
      "Equilibrada",
      "fechamento",
      "real"
    ],
    "start": 3.407,
    "end": 6.741
  },
  {
    "id": 3,
    "scene": "reuse",
    "caption": "Eu reaproveito parte das dezenas do último concurso,",
    "highlightWords": [
      "reaproveito",
      "último",
      "concurso"
    ],
    "start": 6.889,
    "end": 9.556
  },
  {
    "id": 4,
    "scene": "coverage_sum",
    "caption": "com cobertura e soma dentro de faixas testadas estatisticamente.",
    "highlightWords": [
      "cobertura",
      "soma",
      "estatisticamente"
    ],
    "start": 9.593,
    "end": 13.185
  },
  {
    "id": 5,
    "scene": "pain_manual",
    "caption": "Montar 10 ou 20 jogos assim na mão dá trabalho e sempre escapa erro.",
    "highlightWords": [
      "10",
      "20",
      "mão",
      "erro"
    ],
    "start": 13.333,
    "end": 17.481
  },
  {
    "id": 6,
    "scene": "batch_caixa",
    "caption": "Aqui eu gero o lote pronto em segundos e ainda te ajudo a preencher direto na Caixa.",
    "highlightWords": [
      "lote",
      "segundos",
      "preencher",
      "Caixa"
    ],
    "start": 17.556,
    "end": 21.852
  },
  {
    "id": 7,
    "scene": "cta",
    "caption": "Cria sua conta grátis e testa agora. Link na bio.",
    "highlightWords": [
      "conta",
      "grátis",
      "bio"
    ],
    "start": 21.901,
    "end": 24.741
  }
];

// Scene frame boundaries (exact sync with ElevenLabs Marcus 1.08x timestamps)
export const SCENE_14_12_TIMINGS = {
  s1Start: 0,
  s1End: 99,
  s2Start: 99,
  s2End: 204,
  s3Start: 204,
  s3End: 398,
  s4Start: 398,
  s4End: 656,
  s5Start: 656,
  s5End: 763,
  s1NaoChuteFrame: 67,
  s2FechamentoFrame: 68,
  s3CoberturaFrame: 85,
  s3SomaFrame: 110,
  s4SolucaoFrame: 126,
  s4CaixaFrame: 211,
} as const;
