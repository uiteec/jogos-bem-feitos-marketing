import type { SafeCaptionLine } from "../../components/SafeZoneCaptions";

// 24 fps: taxa nativa dos clipes gerados com IA (evita engasgo na conversão)
export const REEL_18_12_FPS = 24;

export interface ReelClip {
  src: string;
  /** Primeiro frame usado do clipe original */
  trimStart: number;
  /** Frame final (exclusivo) do clipe original */
  trimEnd: number;
}

export const REEL_18_12_CLIPS: ReelClip[] = [
  { src: "reel-18-12-video1.mp4", trimStart: 0, trimEnd: 240 },
  // Corta 0,5s parado antes do gesto que limpa a tela
  { src: "reel-18-12-video2.mp4", trimStart: 12, trimEnd: 240 },
  { src: "reel-18-12-video3.mp4", trimStart: 0, trimEnd: 240 },
];

export const REEL_18_12_DURATION_FRAMES = REEL_18_12_CLIPS.reduce(
  (acc, c) => acc + c.trimEnd - c.trimStart,
  0,
);

// [clipe, início, fim, legenda, destaques]: tempos em segundos no clipe original
type RawLine = [number, number, number, string, string[]];

const RAW_LINES: RawLine[] = [
  [0, 0.3, 1.6, "Quem organiza o bolão", ["bolão"]],
  [0, 1.78, 2.7, "do seu grupo hoje?", []],
  [0, 3.1, 4.75, "Ainda é você, no braço?", ["braço"]],
  [0, 5.6, 6.72, "Controlar quem pagou", ["pagou"]],
  [0, 6.92, 8.1, "e dividir jogo no WhatsApp", ["whatsapp"]],
  [0, 8.3, 8.75, "funciona até", []],
  [0, 8.95, 9.85, "dar confusão uma vez.", ["confusão"]],
  [1, 2.8, 4.05, "Eu organizo os jogadores,", ["jogadores"]],
  [1, 4.25, 5.42, "os saldos, as cotas", ["saldos", "cotas"]],
  [1, 5.62, 6.4, "e os jogos do bolão", ["jogos"]],
  [1, 6.6, 7.35, "num lugar só.", ["lugar", "só"]],
  [1, 7.7, 8.5, "Gero o link público", ["link", "público"]],
  [1, 8.7, 9.85, "pro pessoal acompanhar tudo", []],
  [2, 0.06, 2.2, "e já calculo o resultado", ["resultado"]],
  [2, 2.6, 3.95, "e a premiação por cota.", ["cota"]],
  [2, 4.8, 6.05, "Monta seu próximo bolão", ["bolão"]],
  [2, 6.25, 7.45, "sem dor de cabeça.", []],
  [2, 7.85, 8.8, "Cria sua conta grátis", ["conta", "grátis"]],
  [2, 9.0, 9.8, "no link na bio.", ["link", "bio"]],
];

const clipOffsetSeconds = (clip: number) => {
  const before = REEL_18_12_CLIPS.slice(0, clip).reduce(
    (acc, c) => acc + c.trimEnd - c.trimStart,
    0,
  );
  return (before - REEL_18_12_CLIPS[clip].trimStart) / REEL_18_12_FPS;
};

export const REEL_18_12_LINES: SafeCaptionLine[] = RAW_LINES.map(
  ([clip, start, end, caption, highlightWords], idx) => ({
    id: idx + 1,
    scene: `video${clip + 1}`,
    caption,
    highlightWords,
    start: start + clipOffsetSeconds(clip),
    end: end + clipOffsetSeconds(clip),
  }),
);
