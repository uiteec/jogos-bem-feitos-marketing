import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import { AbsoluteFill, staticFile, Track } from "remotion";
import { BackgroundMusic, ReelProgressBar } from "./AudioLayer";
import { BehindSubjectText } from "./BehindSubjectText";
import { MegaViradaEndCard } from "./EndCard";
import { MegaDaViradaSource } from "./MegaDaViradaSource";
import {
  AppOrganizedCard,
  BolaoBenefitsCard,
  CommentPromptPill,
  EventTipBadge,
  HookPrizeCard,
  WhatsAppChaosCard,
} from "./Overlays";
import { StudioBackdrop } from "./StudioBackdrop";

/**
 * Reel 21/12 (Mega da Virada): timeline 100% editável no Remotion Studio.
 *
 * Camadas de trás para frente:
 * 1. Cenário estilizado de estúdio (StudioBackdrop) substituindo o fundo cinza
 * 2. Textos gigantes passando por trás do apresentador (BehindSubjectText)
 * 3. Apresentador recortado com alpha + legendas sincronizadas + End Card (TransitionSeries)
 * 4. Cards e animações grandes em primeiro plano na safe zone 9:16
 * 5. Efeitos sonoros, trilha de fundo com curva de volume e barra de progresso
 */
export const Reel2112: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#050505" }}>
      {/* Camada 1: Cenário estilizado Jogos Bem Feitos + bokeh festivo */}
      <StudioBackdrop
        name="Cenário Estúdio"
        primaryGlow="#009DFF"
        secondaryGlow="#6DDE00"
        studioImageOpacity={0.34}
      />

      {/* Camada 2: Tipografia gigante passando atrás do apresentador */}
      <Track name="Textos atrás do ator">
        <BehindSubjectText
          name="Fundo: R$ 1 BILHÃO"
          from={0}
          durationInFrames={44}
          line1="R$ 1"
          line2="BILHÃO"
          line1Color="#FFFFFF"
          line2Color="#6DDE00"
          fontSize1={124}
          fontSize2={164}
          tiltDeg={-2}
          maxOpacity={0.96}
          style={{ top: 118 }}
        />

        <BehindSubjectText
          name="Fundo: ANO NOVO"
          from={44}
          durationInFrames={72}
          line1="VIRADA"
          line2="ANO NOVO"
          line1Color="#009DFF"
          line2Color="#FFFFFF"
          fontSize1={116}
          fontSize2={132}
          tiltDeg={1.5}
          maxOpacity={0.55}
          style={{ top: 132 }}
        />

        <BehindSubjectText
          name="Fundo: MEGA DA VIRADA"
          from={134}
          durationInFrames={76}
          line1="MEGA DA"
          line2="VIRADA"
          line1Color="#009DFF"
          line2Color="#FFFFFF"
          fontSize1={118}
          fontSize2={156}
          tiltDeg={-2}
          maxOpacity={0.94}
          style={{ top: 122 }}
        />

        <BehindSubjectText
          name="Fundo: BOLÃO"
          from={212}
          durationInFrames={70}
          line1="FAZER UM"
          line2="BOLÃO"
          line1Color="#FFFFFF"
          line2Color="#6DDE00"
          fontSize1={108}
          fontSize2={176}
          tiltDeg={2}
          maxOpacity={0.94}
          style={{ top: 118 }}
        />

        <BehindSubjectText
          name="Fundo: + JOGOS ÷ CUSTOS"
          from={298}
          durationInFrames={82}
          line1="+ JOGOS"
          line2="÷ CUSTOS"
          line1Color="#009DFF"
          line2Color="#6DDE00"
          fontSize1={126}
          fontSize2={136}
          tiltDeg={-1.5}
          maxOpacity={0.86}
          style={{ top: 126 }}
        />

        <BehindSubjectText
          name="Fundo: BAGUNÇA"
          from={408}
          durationInFrames={70}
          line1="BAGUNÇA"
          line2="NO GRUPO"
          line1Color="#FF5E5B"
          line2Color="#FF9F1C"
          fontSize1={134}
          fontSize2={126}
          tiltDeg={-2.5}
          maxOpacity={0.94}
          style={{ top: 124 }}
        />

        <BehindSubjectText
          name="Fundo: ORGANIZE"
          from={492}
          durationInFrames={94}
          line1="ORGANIZE"
          line2="SEU BOLÃO"
          line1Color="#6DDE00"
          line2Color="#FFFFFF"
          fontSize1={132}
          fontSize2={122}
          tiltDeg={1.5}
          maxOpacity={0.94}
          style={{ top: 124 }}
        />

        <BehindSubjectText
          name="Fundo: QUEM VAI?"
          from={594}
          durationInFrames={36}
          line1="QUEM"
          line2="VAI?"
          line1Color="#009DFF"
          line2Color="#6DDE00"
          fontSize1={146}
          fontSize2={178}
          tiltDeg={-2}
          maxOpacity={0.96}
          style={{ top: 112 }}
        />
      </Track>

      {/* Camada 3: Apresentador recortado (12 cortes sem silêncio) + legendas + End Card */}
      <TransitionSeries name="Cortes sem silêncio">
        <TransitionSeries.Sequence
          name="01 Hook: Um bilhão de reais!"
          trimBefore={21}
          durationInFrames={42}
        >
          <MegaDaViradaSource zoom={1.07} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="02 Pergunta: Já imaginou começar o ano?"
          trimBefore={68}
          durationInFrames={76}
        >
          <MegaDaViradaSource zoom={1} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="03 Transição: Pois é,"
          trimBefore={151}
          durationInFrames={16}
        >
          <MegaDaViradaSource zoom={1.06} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="04 Dica: Mega da Virada tá chegando"
          trimBefore={173}
          durationInFrames={77}
        >
          <MegaDaViradaSource zoom={1} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="05 Ideia: Juntar os amigos e fazer um bolão"
          trimBefore={257}
          durationInFrames={72}
        >
          <MegaDaViradaSource zoom={1.07} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="06 Conector: Assim,"
          trimBefore={336}
          durationInFrames={13}
        >
          <MegaDaViradaSource zoom={1} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="07 Benefícios: Mais combinações e dividir custos"
          trimBefore={355}
          durationInFrames={85}
        >
          <MegaDaViradaSource zoom={1} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="08 Virada: Agora,"
          trimBefore={447}
          durationInFrames={12}
        >
          <MegaDaViradaSource zoom={1.08} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="09 Dor: Bagunça no grupo do WhatsApp"
          trimBefore={463}
          durationInFrames={98}
        >
          <MegaDaViradaSource zoom={1.04} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="10 Solução: Jogos Bem Feitos"
          trimBefore={568}
          durationInFrames={97}
        >
          <MegaDaViradaSource zoom={1} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="11 Chamada: E aí,"
          trimBefore={671}
          durationInFrames={10}
        >
          <MegaDaViradaSource zoom={1.08} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence
          name="12 Fechamento: Quem você vai chamar?"
          trimBefore={687}
          durationInFrames={39}
        >
          <MegaDaViradaSource zoom={1.06} originY={26} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence name="13 End Card CTA" durationInFrames={65}>
          <MegaViradaEndCard
            headline="Quem vai entrar no seu bolão?"
            ctaText="Organize grátis • Link na bio"
            footerText="jogosbemfeitos.com.br"
            style={{ backgroundColor: "#050505" }}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Camada 4: Cards e animações grandes em primeiro plano */}
      <Track name="Animações e cards">
        <HookPrizeCard
          name="Card R$ 1 bilhão"
          from={2}
          durationInFrames={42}
          eyebrow="MEGA DA VIRADA"
          value="R$ 1 BILHÃO"
          accentColor="#6DDE00"
          style={{
            position: "absolute",
            top: 1055,
            left: 110,
            width: 860,
          }}
        />

        <EventTipBadge
          name="Badge Dica 31/12"
          from={138}
          durationInFrames={70}
          tag="31/12"
          title="Dica pro seu bolão"
          accentColor="#009DFF"
          style={{
            position: "absolute",
            top: 1110,
            left: 110,
            width: 860,
          }}
        />

        <BolaoBenefitsCard
          name="Cards Benefícios do Bolão"
          from={314}
          durationInFrames={66}
          item1="Mais combinações"
          item2="Custos divididos"
          style={{
            position: "absolute",
            top: 1030,
            left: 110,
            width: 860,
          }}
        />

        <WhatsAppChaosCard
          name="Card Bagunça WhatsApp"
          from={414}
          durationInFrames={60}
          groupTitle="Bolão da Firma"
          msg1="Quem já pagou?"
          msg2="Cadê os números?!"
          msg3="Quantas cotas eu tenho?"
          style={{
            position: "absolute",
            top: 930,
            left: 110,
            width: 860,
          }}
        />

        <AppOrganizedCard
          name="Card Bolão Organizado"
          from={495}
          durationInFrames={90}
          title="Jogos Bem Feitos"
          badge="ORGANIZADO"
          item1="Jogadores e saldos"
          item2="Cotas e jogos"
          item3="Link pra turma"
          style={{
            position: "absolute",
            top: 925,
            left: 110,
            width: 860,
          }}
        />

        <CommentPromptPill
          name="Pill Comente aqui"
          from={598}
          durationInFrames={33}
          text="Marca nos comentários!"
          style={{
            position: "absolute",
            top: 1100,
            left: 110,
            width: 860,
          }}
        />
      </Track>

      {/* Camada 5: Efeitos sonoros, trilha de fundo e barra de progresso */}
      <Track name="Efeitos sonoros">
        <Audio
          name="SFX Hook whoosh"
          src="https://remotion.media/whoosh.wav"
          from={2}
          durationInFrames={24}
          volume={0.22}
        />
        <Audio
          name="SFX Dica tick"
          src={staticFile("ui-tick.mp3")}
          from={138}
          durationInFrames={20}
          volume={0.24}
        />
        <Audio
          name="SFX Bolão whoosh"
          src="https://remotion.media/whoosh.wav"
          from={212}
          durationInFrames={20}
          volume={0.14}
        />
        <Audio
          name="SFX Benefícios tick"
          src={staticFile("ui-tick.mp3")}
          from={314}
          durationInFrames={20}
          volume={0.24}
        />
        <Audio
          name="SFX WhatsApp switch"
          src="https://remotion.media/switch.wav"
          from={414}
          durationInFrames={20}
          volume={0.22}
        />
        <Audio
          name="SFX Solução ding"
          src="https://remotion.media/ding.wav"
          from={495}
          durationInFrames={25}
          volume={0.18}
        />
        <Audio
          name="SFX EndCard tick"
          src={staticFile("ui-tick.mp3")}
          from={632}
          durationInFrames={20}
          volume={0.28}
        />
      </Track>

      <Track name="Trilha de fundo">
        <BackgroundMusic />
      </Track>

      <ReelProgressBar />
    </AbsoluteFill>
  );
};
