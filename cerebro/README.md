# Cérebro de Produção: Jogos Bem Feitos (Instagram & Google Labs Flow)

Este diretório é a fonte única de verdade para manter consistência visual, narrativa, sonora e editorial em todos os vídeos (Instagram Reels e TikTok) do **Jogos Bem Feitos**, com foco em produção no **Google Labs Flow (Veo)**.

Antes de criar qualquer roteiro, cena ou prompt de vídeo, consulte os arquivos abaixo na ordem indicada.

## Mapa do Cérebro

1. [personagens/trevin.md](personagens/trevin.md): ficha completa do personagem **Trevin**, anatomia visual canônica, mapa de expressões, identidade de voz, *Character Lock* pronto para o Google Labs Flow e regras anti-drift.
2. [cenarios-e-ativos.md](cenarios-e-ativos.md): catálogo das imagens oficiais em `imagens/`, cenários fixos (estúdio 9:16, fundo preto minimalista e interface real do produto), paleta, iluminação e trilha sonora.
3. [padrao-google-labs-flow.md](padrao-google-labs-flow.md): fluxo de produção passo a passo no Google Labs Flow (*Ingredients*, *Frames to Video*, *SceneBuilder*), estrutura fixa de prompt em 5 blocos, templates prontos por tipo de cena e checklist de qualidade.
4. [regras-editoriais-e-compliance.md](regras-editoriais-e-compliance.md): tom de voz do Trevin, verdades do produto, limites regulatórios (CONAR, Meta, Caixa, Chrome Web Store) e mapa de produção dos Reels planejados.

## Fontes do repositório integradas neste cérebro

- Regras globais de escrita e design: [CLAUDE.md](../CLAUDE.md)
- Guia de posicionamento do mascote: [contexto/trevin.md](../contexto/trevin.md)
- Funcionalidades reais e roadmap: [contexto/produto.md](../contexto/produto.md) e [contexto/site.md](../contexto/site.md)
- Posicionamento e riscos de mercado: [contexto/pesquisa-mercado/analise-estrategica.md](../contexto/pesquisa-mercado/analise-estrategica.md)
- Referência de interface da extensão: [prompts-base/elements/prompt-caixa-extensao.md](../prompts-base/elements/prompt-caixa-extensao.md)
- Referência de carrosséis (para manter unidade visual no feed): [prompts-base/feed/prompt-feed-carrossel.md](../prompts-base/feed/prompt-feed-carrossel.md)

## 5 Regras de Ouro da Produção de Vídeos

1. **Trevin é sempre o protagonista e narrador (1ª pessoa).** Todo vídeo gira em torno dele falando diretamente com o público.
2. **Consistência primeiro (Ingredients + Locked Identity Block).** Nunca gere cenas do Trevin só "de memória". Use sempre os *Ingredients* oficiais no Google Labs Flow combinados com o bloco fixo em [personagens/trevin.md](personagens/trevin.md).
3. **Pronúncia obrigatória:** sempre **tre-VIN** (oxítona, tônica na última sílaba). Nunca "TRÉ-vin" nem pronúncia em inglês.
4. **Telas de produto reais não são inventadas por IA.** Para cenas de app, gerador, agrupamento, bolão ou extensão na Caixa, use captura real de tela (ou *Frames to Video* a partir de print real). Deixe o Google Labs Flow focado no Trevin, nas transições cinematográficas e nos b-rolls contextuais.
5. **Compliance inegociável:** nunca prometer prêmio, enriquecimento, previsão de sorteio ou aumento de chance de ganhar. Sempre deixar claro que a IA organiza e aplica critérios estatísticos, mas o sorteio continua aleatório.

## Ferramentas e MCPs instalados no ambiente

- **Skills oficiais do Remotion (`remotion-dev/skills`):** instaladas em `.agents/skills/` (transições, legendas, efeitos, áudio, timing e renderização `.mp4` em 9:16).
- **FFmpeg 8.0 + MCP Server (`ffmpeg-mcp` / `ffmpeg-mcp-studio`):** configurado em `C:\Users\usertqi\.gemini\config\mcp_config.json` para acabamento profissional de Reels (cortes, composição de timeline, ducking de trilha sonora, legendas, normalização de áudio e overlay do logotipo).
- **Geração de vídeo com Veo (oficial):** via plugin **Gemini API** no Antigravity Marketplace ou uso direto no **Google Labs Flow** com os prompts gerados por este cérebro.

## Como evoluir este cérebro

Sempre que surgir um novo personagem secundário, um novo cenário recorrente, um padrão de câmera validado ou um aprendizado prático de geração no Google Labs Flow:

- Novos personagens entram em `cerebro/personagens/<nome>.md` seguindo o mesmo formato de `trevin.md`.
- Novos cenários ou imagens de referência entram em `imagens/` e são catalogados em `cerebro/cenarios-e-ativos.md`.
- Ajustes de prompt que funcionarem melhor na prática no Flow devem ser registrados em `cerebro/padrao-google-labs-flow.md` para reaproveitamento nos próximos Reels.
