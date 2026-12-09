# Regras Editoriais, Compliance e Mapa de Produção de Reels

Este documento consolida o que o Trevin **pode e não pode dizer** nos vídeos, com base na realidade técnica do produto e nos riscos regulatórios identificados na pesquisa de mercado, além de mapear a fila imediata de Reels de **dezembro/2026**.

---

## 1. Posicionamento Central da Marca

- **Tese estratégica:** o Jogos Bem Feitos não é "mais um gerador mágico de números". É o **copiloto que organiza e executa a vida do apostador** (gerar com critério, agrupar, organizar bolões com transparência, auxiliar o preenchimento na Caixa e acompanhar resultados), com o **Trevin** como voz e protagonista.
- **Contraste recorrente que funciona bem em Reels:** caminho manual (digitar um por um, lista solta sem critério, bolão bagunçado no WhatsApp) versus caminho organizado com o Trevin.

---

## 2. Verdades do Produto (O que é Ativo Hoje vs. Roadmap)

Consulte sempre [contexto/produto.md](../contexto/produto.md) e [contexto/site.md](../contexto/site.md) antes de gravar roteiros novos:

### Ativo hoje (pode mostrar e afirmar com segurança)
- **9 modalidades suportadas:** Mega-Sena, Quina, Lotofácil, Lotomania, Dupla Sena, Timemania, Dia de Sorte, Super Sete e +Milionária.
- **Gerador de jogos por IA com 5 estratégias:** Aleatório Equilibrado, Repetição Equilibrada, Equilíbrio Estatístico, Tendência Histórica e Similaridade Histórica, com geração de 1 a 50 jogos e **score de aderência** (0 a 100%, selo verde/amarelo/vermelho, referência de qualidade sem bloquear jogos).
- **Organização de jogos:** salvar jogos, criar grupos personalizados (por estratégia, campanha ou turma).
- **Apostas, bolões e jogadores:** cadastrar jogadores, gerenciar créditos/saldos individuais, vincular jogos e cotas, gerar **link público somente leitura** da aposta, gerar textos prontos para WhatsApp e cálculo automático de resultado/premiação por cota.
- **Extensão para o Chrome:** painel lateral que auxilia na inserção dos jogos no portal Loterias CAIXA e acompanhamento/resgate, cobrindo **todas as loterias da Caixa** (não é mais restrita à Lotofácil).
- **Planos publicados no site:** Free (grátis), Basic (R$ 29,90/mês) e Premium (R$ 69,90/mês). *(Antes de usar limites de apostas/dia em anúncio pago, confirmar divergência anotada em `contexto/site.md`.)*

### Cuidado ao comunicar (em desenvolvimento / roadmap)
- **Chat Inteligente conversacional do Trevin (tool-calling livre):** ainda está em testes internos segundo `contexto/produto.md`. Nos Reels atuais, o Trevin **narra o fluxo das telas do produto em 1ª pessoa**, sem encenar uma janela de chat conversacional livre que ainda não está aberta ao público.
- **Aplicativo mobile nativo:** está no roadmap; ao demonstrar telas hoje, referenciar a plataforma web / extensão.

---

## 3. Linhas Vermelhas de Compliance (CONAR, Meta, Google, Caixa e Chrome Web Store)

Este nicho sofre forte ceticismo por causa de golpes que vendem "IA para acertar na loteria" e tem regras rígidas de plataformas. Nunca ultrapasse estes limites em falas, visuais ou legendas:

1. **Zero promessa de prêmio ou previsão:**
   - Nunca dizer ou sugerir que a IA "prevê números", "aumenta a chance de ganhar", "garante acerto" ou "traz enriquecimento".
   - Sempre reforçar, de forma natural e sem juridiquês, que estratégias organizam o conjunto de jogos com lógica estatística e analisam o passado, mas o sorteio continua aleatório.
2. **Linguagem correta sobre a extensão Chrome e a Caixa:**
   - Enquadrar como **preenchimento assistido / organização de apostas**, sempre com o usuário confirmando a operação e o pagamento no canal oficial da Caixa.
   - Sobre resgate de valores: a extensão identifica premiações e conduz o processo, mas o resgate na Caixa sempre passa por confirmação do usuário no canal oficial.
   - Em peças pagas (Ads) ou institucionais que citem a Caixa, manter claro que o Jogos Bem Feitos é uma **plataforma independente, sem vínculo oficial com a Caixa Econômica Federal**.
3. **Visual livre de clichês de cassino ou golpe:**
   - Nunca usar chuva de dinheiro, moedas voando, pessoas comemorando bolada, cores de caça-níquel ou termos apelativos ("método secreto", "hack", "infalível").
4. **Escrita limpa e humana (regras de `CLAUDE.md`):**
   - Nunca usar travessão (em dash) em roteiros, legendas, prompts ou documentação.
   - Sempre criar arquivos de roteiro e produção em `.md` (nunca `.txt`).
   - Revisar textos com a lógica de escrita natural em português brasileiro (sem chavões promocionais de IA).

---

## 4. Fila Imediata de Produção: Reels de Dezembro/2026

Mapa prático dos **6 Reels planejados** em `planejamento/social/2026/12/reels/`, separando o que gerar no **Google Labs Flow** do que capturar diretamente da tela do produto:

| Data | Reel / Pasta | Cenas para Google Labs Flow | Cenas de Tela Real / Edição | Cuidado editorial específico |
|---|---|---|---|---|
| **Sáb 12/12** | `12-12-gerador-ia-teaser` ("aleatório não é variedade") | **Cena 1 (gancho opcional com Trevin no Estúdio)** + **Cena 6 (CTA final: Trevin no Estúdio ou Palco Preto)** | **Cenas 1 a 5:** gravação real do Gerador (aleatório puro vs. lista das 5 estratégias vs. lote organizado) | Estratégias organizam o conjunto; não preveem nem aumentam chance de prêmio |
| **Qui 17/12** | `17-12-estrategia-tendencia-historica` ("Quentes, neutras, atrasadas e frias") | **Cena 1 (Hook com Trevin no Estúdio)** + **Cena 4/5 (Reforço honesto + CTA com Trevin no Palco Preto)** | **Cenas 2 e 3:** tela real do app mostrando classificação/mapa de calor das dezenas e jogo montado | Deixar claro que é classificação de comportamento passado, não previsão |
| **Sáb 19/12** | `19-12-estrategia-repeticao-equilibrada` ("Por que repetir dezenas não é chute") | **Cena 1 (Hook com Trevin no Estúdio)** + **Cena 4/5 (Reforço + CTA com Trevin no Palco Preto)** | **Cenas 2 e 3:** tela real destacando dezenas reaproveitadas do último concurso, cobertura e soma | Nunca afirmar que repetir dezenas aumenta chance de acerto; manter mesma linguagem visual do Reel de 17/12 |
| **Ter 22/12** | `22-12-agrupe-seus-jogos` ("Agrupe seus jogos do seu jeito") | **Cena 2 (Trevin no Estúdio, tom provocador leve)** + **Cena 5 (CTA com Trevin no Palco Preto)** | **Cena 1:** gravação de lista longa sem separação; **Cenas 3 e 4:** tela real "Meus Jogos" com grupos nomeados reais ("Jogos da sorte", "Fechamento do mês", "Bolão do trabalho") | Nomes de grupos devem parecer reais e específicos |
| **Qui 24/12** | `24-12-gerencie-seu-bolao` ("Quem organiza o bolão do seu grupo hoje?") | **Cena 1/2 (B-roll de dor ou Trevin no Estúdio comentando o caos do WhatsApp)** + **Cena 5 (CTA com Trevin)** | **Cena 1:** mock/print estilizado de WhatsApp caótico; **Cenas 3 e 4:** tela real de "Jogadores" e apostas do bolão organizadas | Foco em organização e confiança no grupo, sem prometer premiação |
| **Ter 29/12** | `29-12-fechamento-trevin` ("Eu organizo, eu gero, eu insiro, eu resgato") | **Cena 1 (Abertura: Trevin no Estúdio)** + **Cena 3 (Recap falado: Trevin em close confiante)** + **Cena 4 (Palco Preto + Logo final)** | **Cena 2 (3 a 14s):** montagem rápida reaproveitando clipes reais de tela já gravados nos Reels anteriores | Fechamento de série; manter ritmo de pausa longa na Cena 2 e CTA de conta grátis para começar 2027 |

## 5. Convenção de Organização dos Prompts de Vídeo por Reel

Para manter o repositório limpo e fácil de acompanhar, ao criar os prompts de Google Labs Flow de cada Reel de dezembro/2026, salve dentro da própria pasta do Reel em uma subpasta `prompts-flow/`:

```text
planejamento/social/2026/12/reels/<data-slug>/
  <data>-<slug>.md               Roteiro e pauta
  <data>-audio-fala.md           Texto puro da fala
  <data>-audio-narracao.md       Direção de voz e tempos
  <data>-descricao-postagem.md   Legenda pronta
  prompts-flow/                  Prompts prontos para o Google Labs Flow
    cena-01-gancho.md
    cena-06-cta.md
```
