# Jogos Bem Feitos: Marketing

Repositório de versionamento do planejamento de marketing do produto **Jogos Bem
Feitos**: social media, AdSense/Ads e demais frentes.

## Estrutura

```
cerebro/            Cérebro de produção de vídeos (Google Labs Flow): padrões fixos, personagens, cenários e compliance
  README.md          Índice e regras de ouro para vídeos (Reels/TikTok)
  personagens/       Fichas de personagens e Character Locks (ex.: trevin.md)
  cenarios-e-ativos.md           Catálogo de imagens/, cenários fixos, paleta e áudio
  padrao-google-labs-flow.md     Playbook e templates prontos para Google Labs Flow (Veo)
  regras-editoriais-e-compliance.md  Compliance, verdades do produto e fila de Reels

contexto/           Material de referência sobre o produto e o mercado (base para qualquer peça de marketing)
  produto.md         Visão geral do produto (features, planos, roadmap)
  site.md            Conteúdo extraído do site institucional (copy, planos, CTAs)
  trevin.md          Guia central: Trevin (IA/mascote) como protagonista de todo conteúdo
  pesquisa-mercado/  Pesquisa de mercado e concorrência (20/08/2026)
    analise-estrategica.md   Síntese: concorrência, SWOT, posicionamento, roadmap, riscos
    concorrentes.md           Pesquisa bruta: 21 concorrentes mapeados em detalhe
    jtbd-consumidor.md        Pesquisa bruta: dores do consumidor e 12 Jobs To Be Done
    tam-sam-som.md            Pesquisa bruta: TAM/SAM/SOM, SEO, riscos regulatórios

planejamento/
  adsense/            Planejamento de campanhas de Ads (Google Ads, Meta Ads, etc.)
  social/             Planejamento de social media, organizado por ano/mês
    2026/
      09/             Calendário e pautas de setembro/2026
      10/             Peças de setembro que saíram em outubro
      12/             Peças de setembro adiadas para dezembro/2026
```

## Como usar

- Antes de criar qualquer vídeo ou prompt de Reel no Google Labs Flow, consultar `cerebro/README.md` (personagens, cenários, ativos de `imagens/` e padrões de geração).
- Antes de criar qualquer peça (post, campanha, copy), consultar `contexto/produto.md`
  para garantir que a mensagem está alinhada com o que o produto realmente entrega.
- **Regra de ouro**: todo conteúdo deve girar em torno do **Trevin** (a IA/mascote do
  produto), de preferência na voz dele (ver `contexto/trevin.md`).
- Cada mês de social media vive em `planejamento/social/<ano>/<mes>/`.
- Campanhas de AdSense/Ads ficam em `planejamento/adsense/`, uma pasta ou arquivo por
  campanha/período.
