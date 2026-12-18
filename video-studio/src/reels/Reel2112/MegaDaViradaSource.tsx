import { Audio, Video } from "@remotion/media";
import React from "react";
import {
  Interactive,
  staticFile,
  type InteractivitySchema,
} from "remotion";
import { BrandCaptions } from "./BrandCaptions";

const megaDaViradaSourceSchema = {
  zoom: {
    type: "number",
    default: 1,
    min: 1,
    max: 1.35,
    step: 0.01,
    description: "Zoom da câmera",
    hiddenFromList: false,
  },
  originY: {
    type: "number",
    default: 26,
    min: 0,
    max: 100,
    step: 1,
    description: "Ponto focal vertical (%)",
    hiddenFromList: false,
  },
  offsetY: {
    type: "number",
    default: 105,
    min: -100,
    max: 250,
    step: 5,
    description: "Deslocamento vertical (px)",
    hiddenFromList: false,
  },
} as const satisfies InteractivitySchema;

type MegaDaViradaSourceProps = {
  readonly zoom?: number;
  readonly originY?: number;
  readonly offsetY?: number;
};

const MegaDaViradaSourceInner: React.FC<MegaDaViradaSourceProps> = ({
  zoom = 1,
  originY = 26,
  offsetY = 105,
}) => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
        }}
      >
        <Video
          name="Apresentador recortado"
          src={staticFile("reel-21-12-foreground.webm")}
          muted
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
            scale: `${zoom}`,
            translate: `0px ${offsetY}px`,
            transformOrigin: `50% ${originY}%`,
            filter: "drop-shadow(0 18px 42px rgba(0, 0, 0, 0.72))",
          }}
        />
        <Audio
          name="Voz do apresentador"
          src={staticFile("reel-21-12-voice.m4a")}
        />
      </div>

      {/* Vinheta suave só na base para destacar legendas sem escurecer o fundo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5,5,5,0) 56%, rgba(5,5,5,0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      <BrandCaptions
        name="Legendas sincronizadas"
        width={820}
        combineTokensWithinMilliseconds={3500}
        highlightColor="#6DDE00"
        fontSize={50}
        style={{
          position: "absolute",
          bottom: 458,
          left: 130,
        }}
        captions={[
          { text: "Um", startMs: 880, endMs: 1060, timestampMs: 970, confidence: null },
          { text: " bilhão", startMs: 1060, endMs: 1700, timestampMs: 1380, confidence: null },
          { text: " de", startMs: 1700, endMs: 1860, timestampMs: 1780, confidence: null },
          { text: " reais!", startMs: 1860, endMs: 2440, timestampMs: 2150, confidence: null, pageBreakAfter: true },

          { text: "Já", startMs: 2720, endMs: 2980, timestampMs: 2850, confidence: null },
          { text: " imaginou", startMs: 2980, endMs: 3460, timestampMs: 3220, confidence: null },
          { text: " começar", startMs: 3460, endMs: 3820, timestampMs: 3640, confidence: null },
          { text: " o", startMs: 3820, endMs: 4000, timestampMs: 3910, confidence: null },
          { text: " ano", startMs: 4000, endMs: 4160, timestampMs: 4080, confidence: null, pageBreakAfter: true },

          { text: "com", startMs: 4160, endMs: 4340, timestampMs: 4250, confidence: null },
          { text: " uma", startMs: 4340, endMs: 4520, timestampMs: 4430, confidence: null },
          { text: " parte", startMs: 4520, endMs: 4960, timestampMs: 4740, confidence: null },
          { text: " desse", startMs: 4960, endMs: 5200, timestampMs: 5080, confidence: null },
          { text: " prêmio?", startMs: 5200, endMs: 5720, timestampMs: 5460, confidence: null, pageBreakAfter: true },

          { text: "Pois", startMs: 6040, endMs: 6260, timestampMs: 6150, confidence: null },
          { text: " é,", startMs: 6260, endMs: 6640, timestampMs: 6450, confidence: null, pageBreakAfter: true },

          { text: "a", startMs: 6940, endMs: 7060, timestampMs: 7000, confidence: null },
          { text: " Mega", startMs: 7060, endMs: 7380, timestampMs: 7220, confidence: null },
          { text: " da", startMs: 7380, endMs: 7540, timestampMs: 7460, confidence: null },
          { text: " Virada", startMs: 7540, endMs: 7880, timestampMs: 7710, confidence: null },
          { text: " tá", startMs: 7880, endMs: 8080, timestampMs: 7980, confidence: null },
          { text: " chegando", startMs: 8080, endMs: 8620, timestampMs: 8350, confidence: null, pageBreakAfter: true },

          { text: "e", startMs: 8620, endMs: 8720, timestampMs: 8670, confidence: null },
          { text: " eu", startMs: 8720, endMs: 8820, timestampMs: 8770, confidence: null },
          { text: " quero", startMs: 8820, endMs: 9120, timestampMs: 8970, confidence: null },
          { text: " te", startMs: 9120, endMs: 9280, timestampMs: 9200, confidence: null },
          { text: " dar", startMs: 9280, endMs: 9420, timestampMs: 9350, confidence: null },
          { text: " uma", startMs: 9420, endMs: 9580, timestampMs: 9500, confidence: null },
          { text: " dica!", startMs: 9580, endMs: 9960, timestampMs: 9770, confidence: null, pageBreakAfter: true },

          { text: "Você", startMs: 10300, endMs: 10480, timestampMs: 10390, confidence: null },
          { text: " já", startMs: 10480, endMs: 10660, timestampMs: 10570, confidence: null },
          { text: " pensou", startMs: 10660, endMs: 11040, timestampMs: 10850, confidence: null },
          { text: " em", startMs: 11040, endMs: 11140, timestampMs: 11090, confidence: null },
          { text: " juntar", startMs: 11140, endMs: 11480, timestampMs: 11310, confidence: null, pageBreakAfter: true },

          { text: "os", startMs: 11480, endMs: 11600, timestampMs: 11540, confidence: null },
          { text: " seus", startMs: 11600, endMs: 11700, timestampMs: 11650, confidence: null },
          { text: " amigos", startMs: 11700, endMs: 12120, timestampMs: 11910, confidence: null },
          { text: " e", startMs: 12120, endMs: 12340, timestampMs: 12230, confidence: null },
          { text: " fazer", startMs: 12340, endMs: 12580, timestampMs: 12460, confidence: null },
          { text: " um", startMs: 12580, endMs: 12740, timestampMs: 12660, confidence: null },
          { text: " bolão?", startMs: 12740, endMs: 13120, timestampMs: 12930, confidence: null, pageBreakAfter: true },

          { text: "Assim,", startMs: 13460, endMs: 13920, timestampMs: 13690, confidence: null, pageBreakAfter: true },

          { text: "vocês", startMs: 14200, endMs: 14400, timestampMs: 14300, confidence: null },
          { text: " conseguem", startMs: 14400, endMs: 14900, timestampMs: 14650, confidence: null },
          { text: " jogar", startMs: 14900, endMs: 15100, timestampMs: 15000, confidence: null, pageBreakAfter: true },

          { text: "mais", startMs: 15100, endMs: 15520, timestampMs: 15310, confidence: null },
          { text: " combinações", startMs: 15520, endMs: 16220, timestampMs: 15870, confidence: null, pageBreakAfter: true },

          { text: "e", startMs: 16220, endMs: 16540, timestampMs: 16380, confidence: null },
          { text: " dividir", startMs: 16540, endMs: 16960, timestampMs: 16750, confidence: null },
          { text: " os", startMs: 16960, endMs: 17080, timestampMs: 17020, confidence: null },
          { text: " custos.", startMs: 17080, endMs: 17560, timestampMs: 17320, confidence: null, pageBreakAfter: true },

          { text: "Agora,", startMs: 17880, endMs: 18320, timestampMs: 18100, confidence: null, pageBreakAfter: true },

          { text: "pra", startMs: 18600, endMs: 18680, timestampMs: 18640, confidence: null },
          { text: " não", startMs: 18680, endMs: 18980, timestampMs: 18830, confidence: null },
          { text: " virar", startMs: 18980, endMs: 19380, timestampMs: 19180, confidence: null },
          { text: " aquela", startMs: 19380, endMs: 19720, timestampMs: 19550, confidence: null },
          { text: " bagunça", startMs: 19720, endMs: 20360, timestampMs: 20040, confidence: null, pageBreakAfter: true },

          { text: "no", startMs: 20360, endMs: 20480, timestampMs: 20420, confidence: null },
          { text: " grupo", startMs: 20480, endMs: 20700, timestampMs: 20590, confidence: null },
          { text: " do", startMs: 20700, endMs: 20860, timestampMs: 20780, confidence: null },
          { text: " WhatsApp,", startMs: 20860, endMs: 21400, timestampMs: 21130, confidence: null, pageBreakAfter: true },

          { text: "eu", startMs: 21620, endMs: 21740, timestampMs: 21680, confidence: null },
          { text: " vou", startMs: 21740, endMs: 21900, timestampMs: 21820, confidence: null },
          { text: " te", startMs: 21900, endMs: 22020, timestampMs: 21960, confidence: null },
          { text: " ajudar!", startMs: 22020, endMs: 22400, timestampMs: 22210, confidence: null, pageBreakAfter: true },

          { text: "Acesse", startMs: 22780, endMs: 23300, timestampMs: 23040, confidence: null },
          { text: " o", startMs: 23300, endMs: 23440, timestampMs: 23370, confidence: null },
          { text: " Jogos", startMs: 23440, endMs: 23680, timestampMs: 23560, confidence: null },
          { text: " Bem", startMs: 23680, endMs: 23980, timestampMs: 23830, confidence: null },
          { text: " Feitos", startMs: 23980, endMs: 24380, timestampMs: 24180, confidence: null, pageBreakAfter: true },

          { text: "e", startMs: 24380, endMs: 24520, timestampMs: 24450, confidence: null },
          { text: " organize", startMs: 24520, endMs: 24980, timestampMs: 24750, confidence: null },
          { text: " o", startMs: 24980, endMs: 25100, timestampMs: 25040, confidence: null },
          { text: " bolão", startMs: 25100, endMs: 25400, timestampMs: 25250, confidence: null, pageBreakAfter: true },

          { text: "dos", startMs: 25400, endMs: 25540, timestampMs: 25470, confidence: null },
          { text: " seus", startMs: 25540, endMs: 25680, timestampMs: 25610, confidence: null },
          { text: " amigos", startMs: 25680, endMs: 26040, timestampMs: 25860, confidence: null },
          { text: " por", startMs: 26040, endMs: 26320, timestampMs: 26180, confidence: null },
          { text: " lá!", startMs: 26320, endMs: 26560, timestampMs: 26440, confidence: null, pageBreakAfter: true },

          { text: "E", startMs: 26880, endMs: 26960, timestampMs: 26920, confidence: null },
          { text: " aí,", startMs: 26960, endMs: 27200, timestampMs: 27080, confidence: null, pageBreakAfter: true },

          { text: "quem", startMs: 27480, endMs: 27580, timestampMs: 27530, confidence: null },
          { text: " você", startMs: 27580, endMs: 27820, timestampMs: 27700, confidence: null },
          { text: " vai", startMs: 27820, endMs: 27960, timestampMs: 27890, confidence: null },
          { text: " chamar", startMs: 27960, endMs: 28300, timestampMs: 28130, confidence: null },
          { text: " pro", startMs: 28300, endMs: 28440, timestampMs: 28370, confidence: null },
          { text: " seu", startMs: 28440, endMs: 28580, timestampMs: 28510, confidence: null },
          { text: " bolão?", startMs: 28580, endMs: 29000, timestampMs: 28790, confidence: null },
        ]}
      />
    </>
  );
};

export const MegaDaViradaSource = Interactive.create({
  Component: MegaDaViradaSourceInner,
  layout: "absolute-fill",
  schema: megaDaViradaSourceSchema,
});
