export type Speaker = "professor" | "trevin";

export interface WordToken {
  text: string;
  start: number;
  end: number;
  highlight?: boolean;
}

export interface DialogueCaption {
  id: number;
  speaker: Speaker;
  start: number;
  end: number;
  words: WordToken[];
}

export interface TimelineClip {
  id: string;
  file: string;
  fromFrame: number;
  durationInFrames: number;
  punchZoom: { fromFrame: number; toFrame: number; scale: number } | null;
}

export const PROF_TREVIN_FPS = 24;
export const PROF_TREVIN_END_CARD_FROM = 1415;
export const PROF_TREVIN_END_CARD_DURATION = 54;
export const PROF_TREVIN_DURATION_FRAMES = 1469;

export const PROF_TREVIN_CLIPS: TimelineClip[] = [
  {
    "id": "part1",
    "file": "prof-trevin/part1.mp4",
    "fromFrame": 0,
    "durationInFrames": 173,
    "punchZoom": null
  },
  {
    "id": "part2",
    "file": "prof-trevin/part2.mp4",
    "fromFrame": 173,
    "durationInFrames": 221,
    "punchZoom": null
  },
  {
    "id": "part3",
    "file": "prof-trevin/part3.mp4",
    "fromFrame": 394,
    "durationInFrames": 221,
    "punchZoom": {
      "fromFrame": 158,
      "toFrame": 220,
      "scale": 1.055
    }
  },
  {
    "id": "part4",
    "file": "prof-trevin/part4.mp4",
    "fromFrame": 615,
    "durationInFrames": 238,
    "punchZoom": null
  },
  {
    "id": "part5a",
    "file": "prof-trevin/part5a.mp4",
    "fromFrame": 853,
    "durationInFrames": 222,
    "punchZoom": null
  },
  {
    "id": "part5b",
    "file": "prof-trevin/part5b.mp4",
    "fromFrame": 1075,
    "durationInFrames": 110,
    "punchZoom": {
      "fromFrame": 56,
      "toFrame": 107,
      "scale": 1.05
    }
  },
  {
    "id": "part6",
    "file": "prof-trevin/part6.mp4",
    "fromFrame": 1185,
    "durationInFrames": 238,
    "punchZoom": {
      "fromFrame": 164,
      "toFrame": 235,
      "scale": 1.045
    }
  }
];

export const PROF_TREVIN_CAPTIONS: DialogueCaption[] = [
  {
    "speaker": "professor",
    "start": 0.11,
    "end": 1.51,
    "words": [
      {
        "text": "Como",
        "start": 0.11,
        "end": 0.65,
        "highlight": false
      },
      {
        "text": "assim,",
        "start": 0.65,
        "end": 1.01,
        "highlight": false
      },
      {
        "text": "Trevin?",
        "start": 1.13,
        "end": 1.51,
        "highlight": true
      }
    ],
    "id": 1
  },
  {
    "speaker": "professor",
    "start": 1.95,
    "end": 3.67,
    "words": [
      {
        "text": "Me",
        "start": 1.95,
        "end": 2.07,
        "highlight": false
      },
      {
        "text": "explica",
        "start": 2.07,
        "end": 2.61,
        "highlight": false
      },
      {
        "text": "que",
        "start": 2.61,
        "end": 2.77,
        "highlight": false
      },
      {
        "text": "eu",
        "start": 2.77,
        "end": 2.83,
        "highlight": false
      },
      {
        "text": "não",
        "start": 2.83,
        "end": 2.93,
        "highlight": false
      },
      {
        "text": "estou",
        "start": 2.93,
        "end": 3.03,
        "highlight": false
      },
      {
        "text": "entendendo.",
        "start": 3.03,
        "end": 3.67,
        "highlight": false
      }
    ],
    "id": 2
  },
  {
    "speaker": "professor",
    "start": 4.41,
    "end": 5.63,
    "words": [
      {
        "text": "Como",
        "start": 4.41,
        "end": 4.67,
        "highlight": false
      },
      {
        "text": "é",
        "start": 4.67,
        "end": 4.77,
        "highlight": false
      },
      {
        "text": "que",
        "start": 4.77,
        "end": 4.81,
        "highlight": false
      },
      {
        "text": "você",
        "start": 4.81,
        "end": 5.03,
        "highlight": false
      },
      {
        "text": "vai",
        "start": 5.03,
        "end": 5.19,
        "highlight": false
      },
      {
        "text": "me",
        "start": 5.19,
        "end": 5.29,
        "highlight": false
      },
      {
        "text": "ajudar",
        "start": 5.29,
        "end": 5.63,
        "highlight": false
      }
    ],
    "id": 3
  },
  {
    "speaker": "professor",
    "start": 5.63,
    "end": 6.87,
    "words": [
      {
        "text": "com",
        "start": 5.63,
        "end": 5.87,
        "highlight": false
      },
      {
        "text": "os",
        "start": 5.87,
        "end": 5.99,
        "highlight": false
      },
      {
        "text": "jogos",
        "start": 5.99,
        "end": 6.27,
        "highlight": true
      },
      {
        "text": "da",
        "start": 6.27,
        "end": 6.43,
        "highlight": false
      },
      {
        "text": "loteria?",
        "start": 6.43,
        "end": 6.87,
        "highlight": true
      }
    ],
    "id": 4
  },
  {
    "speaker": "trevin",
    "start": 7.208,
    "end": 8.128,
    "words": [
      {
        "text": "É",
        "start": 7.208,
        "end": 7.388,
        "highlight": false
      },
      {
        "text": "simples,",
        "start": 7.388,
        "end": 7.748,
        "highlight": false
      },
      {
        "text": "professor.",
        "start": 7.848,
        "end": 8.128,
        "highlight": false
      }
    ],
    "id": 5
  },
  {
    "speaker": "trevin",
    "start": 8.768,
    "end": 11.028,
    "words": [
      {
        "text": "Eu",
        "start": 8.768,
        "end": 8.888,
        "highlight": false
      },
      {
        "text": "posso",
        "start": 8.888,
        "end": 9.088,
        "highlight": false
      },
      {
        "text": "analisar",
        "start": 9.088,
        "end": 9.728,
        "highlight": false
      },
      {
        "text": "milhares",
        "start": 9.728,
        "end": 10.348,
        "highlight": true
      },
      {
        "text": "de",
        "start": 10.348,
        "end": 10.448,
        "highlight": false
      },
      {
        "text": "resultados,",
        "start": 10.448,
        "end": 11.028,
        "highlight": true
      }
    ],
    "id": 6
  },
  {
    "speaker": "trevin",
    "start": 11.448,
    "end": 12.608,
    "words": [
      {
        "text": "identificar",
        "start": 11.448,
        "end": 12.088,
        "highlight": false
      },
      {
        "text": "padrões",
        "start": 12.088,
        "end": 12.608,
        "highlight": false
      }
    ],
    "id": 7
  },
  {
    "speaker": "trevin",
    "start": 12.608,
    "end": 14.628,
    "words": [
      {
        "text": "estatísticos",
        "start": 12.608,
        "end": 13.408,
        "highlight": true
      },
      {
        "text": "e",
        "start": 13.408,
        "end": 13.808,
        "highlight": false
      },
      {
        "text": "ajudar",
        "start": 13.808,
        "end": 14.088,
        "highlight": false
      },
      {
        "text": "você",
        "start": 14.088,
        "end": 14.468,
        "highlight": false
      },
      {
        "text": "a",
        "start": 14.468,
        "end": 14.628,
        "highlight": false
      }
    ],
    "id": 8
  },
  {
    "speaker": "trevin",
    "start": 14.628,
    "end": 16.328,
    "words": [
      {
        "text": "montar",
        "start": 14.628,
        "end": 15.028,
        "highlight": false
      },
      {
        "text": "suas",
        "start": 15.028,
        "end": 15.208,
        "highlight": false
      },
      {
        "text": "estratégias",
        "start": 15.208,
        "end": 15.948,
        "highlight": true
      },
      {
        "text": "de",
        "start": 15.948,
        "end": 16.048,
        "highlight": false
      },
      {
        "text": "jogo.",
        "start": 16.048,
        "end": 16.328,
        "highlight": false
      }
    ],
    "id": 9
  },
  {
    "speaker": "professor",
    "start": 16.417,
    "end": 18.377,
    "words": [
      {
        "text": "Ah,",
        "start": 16.417,
        "end": 16.997,
        "highlight": false
      },
      {
        "text": "então",
        "start": 17.157,
        "end": 17.217,
        "highlight": false
      },
      {
        "text": "você",
        "start": 17.217,
        "end": 17.437,
        "highlight": false
      },
      {
        "text": "consegue",
        "start": 17.437,
        "end": 17.797,
        "highlight": false
      },
      {
        "text": "me",
        "start": 17.797,
        "end": 17.917,
        "highlight": false
      },
      {
        "text": "dizer",
        "start": 17.917,
        "end": 18.177,
        "highlight": false
      },
      {
        "text": "quais",
        "start": 18.177,
        "end": 18.377,
        "highlight": false
      }
    ],
    "id": 10
  },
  {
    "speaker": "professor",
    "start": 18.377,
    "end": 20.217,
    "words": [
      {
        "text": "números",
        "start": 18.377,
        "end": 18.797,
        "highlight": false
      },
      {
        "text": "vão",
        "start": 18.797,
        "end": 18.977,
        "highlight": false
      },
      {
        "text": "sair",
        "start": 18.977,
        "end": 19.197,
        "highlight": false
      },
      {
        "text": "no",
        "start": 19.197,
        "end": 19.337,
        "highlight": false
      },
      {
        "text": "próximo",
        "start": 19.337,
        "end": 19.617,
        "highlight": true
      },
      {
        "text": "sorteio?",
        "start": 19.617,
        "end": 20.217,
        "highlight": true
      }
    ],
    "id": 11
  },
  {
    "speaker": "trevin",
    "start": 21.097,
    "end": 22.657,
    "words": [
      {
        "text": "Se",
        "start": 21.097,
        "end": 21.617,
        "highlight": false
      },
      {
        "text": "eu",
        "start": 21.617,
        "end": 21.717,
        "highlight": false
      },
      {
        "text": "soubesse,",
        "start": 21.717,
        "end": 22.257,
        "highlight": false
      },
      {
        "text": "professor,",
        "start": 22.317,
        "end": 22.657,
        "highlight": false
      }
    ],
    "id": 12
  },
  {
    "speaker": "trevin",
    "start": 23.137,
    "end": 23.997,
    "words": [
      {
        "text": "a",
        "start": 23.137,
        "end": 23.157,
        "highlight": false
      },
      {
        "text": "gente",
        "start": 23.157,
        "end": 23.317,
        "highlight": false
      },
      {
        "text": "estaria",
        "start": 23.317,
        "end": 23.657,
        "highlight": false
      },
      {
        "text": "tendo",
        "start": 23.657,
        "end": 23.917,
        "highlight": false
      },
      {
        "text": "essa",
        "start": 23.917,
        "end": 23.997,
        "highlight": false
      }
    ],
    "id": 13
  },
  {
    "speaker": "trevin",
    "start": 23.997,
    "end": 25.157,
    "words": [
      {
        "text": "conversa",
        "start": 23.997,
        "end": 24.497,
        "highlight": false
      },
      {
        "text": "nas",
        "start": 24.497,
        "end": 24.597,
        "highlight": false
      },
      {
        "text": "Maldivas.",
        "start": 24.597,
        "end": 25.157,
        "highlight": true
      }
    ],
    "id": 14
  },
  {
    "speaker": "professor",
    "start": 25.625,
    "end": 26.725,
    "words": [
      {
        "text": "Tá",
        "start": 25.625,
        "end": 25.885,
        "highlight": false
      },
      {
        "text": "bom,",
        "start": 25.885,
        "end": 26.085,
        "highlight": false
      },
      {
        "text": "espertinho!",
        "start": 26.105,
        "end": 26.725,
        "highlight": true
      }
    ],
    "id": 15
  },
  {
    "speaker": "professor",
    "start": 27.185,
    "end": 28.825,
    "words": [
      {
        "text": "Mas",
        "start": 27.185,
        "end": 27.325,
        "highlight": false
      },
      {
        "text": "o",
        "start": 27.325,
        "end": 27.425,
        "highlight": false
      },
      {
        "text": "que",
        "start": 27.425,
        "end": 27.505,
        "highlight": false
      },
      {
        "text": "você",
        "start": 27.505,
        "end": 27.725,
        "highlight": false
      },
      {
        "text": "consegue",
        "start": 27.725,
        "end": 28.065,
        "highlight": false
      },
      {
        "text": "fazer",
        "start": 28.065,
        "end": 28.305,
        "highlight": false
      },
      {
        "text": "de",
        "start": 28.305,
        "end": 28.465,
        "highlight": false
      },
      {
        "text": "verdade?",
        "start": 28.465,
        "end": 28.825,
        "highlight": false
      }
    ],
    "id": 16
  },
  {
    "speaker": "trevin",
    "start": 29.505,
    "end": 30.785,
    "words": [
      {
        "text": "Posso",
        "start": 29.505,
        "end": 29.885,
        "highlight": false
      },
      {
        "text": "analisar",
        "start": 29.885,
        "end": 30.285,
        "highlight": false
      },
      {
        "text": "frequências,",
        "start": 30.285,
        "end": 30.785,
        "highlight": true
      }
    ],
    "id": 17
  },
  {
    "speaker": "trevin",
    "start": 31.025,
    "end": 32.805,
    "words": [
      {
        "text": "dezenas",
        "start": 31.025,
        "end": 31.445,
        "highlight": false
      },
      {
        "text": "atrasadas,",
        "start": 31.445,
        "end": 32.005,
        "highlight": true
      },
      {
        "text": "combinações,",
        "start": 32.245,
        "end": 32.805,
        "highlight": false
      }
    ],
    "id": 18
  },
  {
    "speaker": "trevin",
    "start": 32.965,
    "end": 34.265,
    "words": [
      {
        "text": "filtros",
        "start": 32.965,
        "end": 33.205,
        "highlight": true
      },
      {
        "text": "matemáticos",
        "start": 33.205,
        "end": 33.785,
        "highlight": true
      },
      {
        "text": "e",
        "start": 33.785,
        "end": 33.885,
        "highlight": false
      },
      {
        "text": "até",
        "start": 33.885,
        "end": 33.985,
        "highlight": false
      },
      {
        "text": "ajudar",
        "start": 33.985,
        "end": 34.265,
        "highlight": false
      }
    ],
    "id": 19
  },
  {
    "speaker": "trevin",
    "start": 34.265,
    "end": 35.425,
    "words": [
      {
        "text": "você",
        "start": 34.265,
        "end": 34.485,
        "highlight": false
      },
      {
        "text": "a",
        "start": 34.485,
        "end": 34.565,
        "highlight": false
      },
      {
        "text": "organizar",
        "start": 34.565,
        "end": 34.985,
        "highlight": false
      },
      {
        "text": "seus",
        "start": 34.985,
        "end": 35.085,
        "highlight": false
      },
      {
        "text": "bolões.",
        "start": 35.085,
        "end": 35.425,
        "highlight": true
      }
    ],
    "id": 20
  },
  {
    "speaker": "trevin",
    "start": 35.642,
    "end": 36.682,
    "words": [
      {
        "text": "Mas",
        "start": 35.642,
        "end": 36.182,
        "highlight": false
      },
      {
        "text": "lembre-se!",
        "start": 36.182,
        "end": 36.682,
        "highlight": false
      }
    ],
    "id": 21
  },
  {
    "speaker": "trevin",
    "start": 37.122,
    "end": 38.742,
    "words": [
      {
        "text": "Resultados",
        "start": 37.122,
        "end": 37.662,
        "highlight": true
      },
      {
        "text": "anteriores",
        "start": 37.662,
        "end": 38.402,
        "highlight": false
      },
      {
        "text": "não",
        "start": 38.402,
        "end": 38.742,
        "highlight": false
      }
    ],
    "id": 22
  },
  {
    "speaker": "trevin",
    "start": 38.742,
    "end": 40.662,
    "words": [
      {
        "text": "determinam",
        "start": 38.742,
        "end": 39.422,
        "highlight": false
      },
      {
        "text": "os",
        "start": 39.422,
        "end": 39.582,
        "highlight": false
      },
      {
        "text": "próximos",
        "start": 39.582,
        "end": 40.062,
        "highlight": false
      },
      {
        "text": "sorteios.",
        "start": 40.062,
        "end": 40.662,
        "highlight": false
      }
    ],
    "id": 23
  },
  {
    "speaker": "professor",
    "start": 41.542,
    "end": 43.122,
    "words": [
      {
        "text": "E",
        "start": 41.542,
        "end": 42.222,
        "highlight": false
      },
      {
        "text": "eu",
        "start": 42.222,
        "end": 42.282,
        "highlight": false
      },
      {
        "text": "preciso",
        "start": 42.282,
        "end": 42.542,
        "highlight": false
      },
      {
        "text": "ser",
        "start": 42.542,
        "end": 42.842,
        "highlight": false
      },
      {
        "text": "bom",
        "start": 42.842,
        "end": 43.022,
        "highlight": false
      },
      {
        "text": "em",
        "start": 43.022,
        "end": 43.122,
        "highlight": false
      }
    ],
    "id": 24
  },
  {
    "speaker": "professor",
    "start": 43.122,
    "end": 44.562,
    "words": [
      {
        "text": "matemática",
        "start": 43.122,
        "end": 43.662,
        "highlight": true
      },
      {
        "text": "para",
        "start": 43.662,
        "end": 43.802,
        "highlight": false
      },
      {
        "text": "usar",
        "start": 43.802,
        "end": 44.022,
        "highlight": false
      },
      {
        "text": "tudo",
        "start": 44.022,
        "end": 44.222,
        "highlight": false
      },
      {
        "text": "isso?",
        "start": 44.222,
        "end": 44.562,
        "highlight": false
      }
    ],
    "id": 25
  },
  {
    "speaker": "trevin",
    "start": 44.842,
    "end": 46.082,
    "words": [
      {
        "text": "Claro",
        "start": 44.842,
        "end": 45.222,
        "highlight": false
      },
      {
        "text": "que",
        "start": 45.222,
        "end": 45.442,
        "highlight": false
      },
      {
        "text": "não,",
        "start": 45.442,
        "end": 45.662,
        "highlight": false
      },
      {
        "text": "professor!",
        "start": 45.722,
        "end": 46.082,
        "highlight": false
      }
    ],
    "id": 26
  },
  {
    "speaker": "trevin",
    "start": 47.262,
    "end": 48.902,
    "words": [
      {
        "text": "A",
        "start": 47.262,
        "end": 47.482,
        "highlight": false
      },
      {
        "text": "matemática",
        "start": 47.482,
        "end": 48.082,
        "highlight": true
      },
      {
        "text": "você",
        "start": 48.082,
        "end": 48.322,
        "highlight": false
      },
      {
        "text": "deixa",
        "start": 48.322,
        "end": 48.662,
        "highlight": false
      },
      {
        "text": "comigo!",
        "start": 48.662,
        "end": 48.902,
        "highlight": true
      }
    ],
    "id": 27
  },
  {
    "speaker": "professor",
    "start": 49.395,
    "end": 50.795,
    "words": [
      {
        "text": "Rapaz,",
        "start": 49.395,
        "end": 50.015,
        "highlight": false
      },
      {
        "text": "eu",
        "start": 50.135,
        "end": 50.195,
        "highlight": false
      },
      {
        "text": "acho",
        "start": 50.195,
        "end": 50.355,
        "highlight": false
      },
      {
        "text": "que",
        "start": 50.355,
        "end": 50.475,
        "highlight": false
      },
      {
        "text": "vou",
        "start": 50.475,
        "end": 50.615,
        "highlight": false
      },
      {
        "text": "acabar",
        "start": 50.615,
        "end": 50.795,
        "highlight": false
      }
    ],
    "id": 28
  },
  {
    "speaker": "professor",
    "start": 50.795,
    "end": 51.995,
    "words": [
      {
        "text": "perdendo",
        "start": 50.795,
        "end": 51.295,
        "highlight": false
      },
      {
        "text": "o",
        "start": 51.295,
        "end": 51.395,
        "highlight": false
      },
      {
        "text": "meu",
        "start": 51.395,
        "end": 51.415,
        "highlight": false
      },
      {
        "text": "emprego!",
        "start": 51.415,
        "end": 51.995,
        "highlight": true
      }
    ],
    "id": 29
  },
  {
    "speaker": "trevin",
    "start": 53.335,
    "end": 53.975,
    "words": [
      {
        "text": "Relaxa,",
        "start": 53.335,
        "end": 53.695,
        "highlight": true
      },
      {
        "text": "professor.",
        "start": 53.755,
        "end": 53.975,
        "highlight": false
      }
    ],
    "id": 30
  },
  {
    "speaker": "trevin",
    "start": 54.395,
    "end": 56.115,
    "words": [
      {
        "text": "Ainda",
        "start": 54.395,
        "end": 54.595,
        "highlight": false
      },
      {
        "text": "preciso",
        "start": 54.595,
        "end": 54.915,
        "highlight": false
      },
      {
        "text": "de",
        "start": 54.915,
        "end": 55.115,
        "highlight": false
      },
      {
        "text": "você",
        "start": 55.115,
        "end": 55.315,
        "highlight": false
      },
      {
        "text": "pra",
        "start": 55.315,
        "end": 55.455,
        "highlight": false
      },
      {
        "text": "gravar",
        "start": 55.455,
        "end": 55.735,
        "highlight": false
      },
      {
        "text": "os",
        "start": 55.735,
        "end": 55.835,
        "highlight": false
      },
      {
        "text": "vídeos.",
        "start": 55.835,
        "end": 56.115,
        "highlight": false
      }
    ],
    "id": 31
  },
  {
    "speaker": "professor",
    "start": 56.315,
    "end": 57.075,
    "words": [
      {
        "text": "Quer",
        "start": 56.315,
        "end": 56.375,
        "highlight": false
      },
      {
        "text": "conhecer",
        "start": 56.375,
        "end": 56.675,
        "highlight": false
      },
      {
        "text": "o",
        "start": 56.675,
        "end": 56.755,
        "highlight": false
      },
      {
        "text": "Trevin?",
        "start": 56.755,
        "end": 57.075,
        "highlight": true
      }
    ],
    "id": 32
  },
  {
    "speaker": "professor",
    "start": 57.195,
    "end": 58.215,
    "words": [
      {
        "text": "Acesse",
        "start": 57.195,
        "end": 57.435,
        "highlight": false
      },
      {
        "text": "o",
        "start": 57.435,
        "end": 57.475,
        "highlight": false
      },
      {
        "text": "Jogos",
        "start": 57.475,
        "end": 57.655,
        "highlight": true
      },
      {
        "text": "Bem",
        "start": 57.655,
        "end": 57.835,
        "highlight": true
      },
      {
        "text": "Feitos.",
        "start": 57.835,
        "end": 58.215,
        "highlight": true
      }
    ],
    "id": 33
  },
  {
    "speaker": "professor",
    "start": 58.435,
    "end": 59.075,
    "words": [
      {
        "text": "O",
        "start": 58.435,
        "end": 58.515,
        "highlight": false
      },
      {
        "text": "link",
        "start": 58.515,
        "end": 58.655,
        "highlight": true
      },
      {
        "text": "tá",
        "start": 58.655,
        "end": 58.815,
        "highlight": false
      },
      {
        "text": "na",
        "start": 58.815,
        "end": 58.895,
        "highlight": false
      },
      {
        "text": "bio.",
        "start": 58.895,
        "end": 59.075,
        "highlight": true
      }
    ],
    "id": 34
  }
];
