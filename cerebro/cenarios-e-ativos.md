# Cenários Fixos, Ativos Visuais e Direção de Arte

Este arquivo cataloga todos os ativos oficiais da pasta `imagens/`, define os cenários recorrentes da série de Reels e trava a paleta visual, a iluminação e a assinatura sonora da marca **Jogos Bem Feitos**.

---

## 1. Catálogo Oficial da Pasta `imagens/`

Atenção aos nomes atuais dos arquivos em `imagens/` para evitar subir o ativo errado no Google Labs Flow:

| Arquivo | O que realmente contém | Uso recomendado no Google Labs Flow / Edição |
|---|---|---|
| [imagens/trevin1.png](../imagens/trevin1.png) | Trevin 3D no estúdio fazendo joinha, olhos em arco feliz, fundo com janela dourada, bolinhas com trevo e quadro escrito "Mais jogos / Mais possibilidades" | Referência mestre de estilo, iluminação e integração do Trevin no cenário. **Atenção:** tem texto na parede à esquerda; evite subir sem recorte como Ingredient se não quiser o Veo tentando desenhar texto na parede. |
| [imagens/logo-trevin.png](../imagens/logo-trevin.png) | Trevin 3D isolado em fundo preto `#050505` fazendo joinha, posicionado acima do wordmark "Jogos Bem Feitos" | Melhor fonte para recortar um **Ingredient limpo do Trevin** (removendo o texto da base). Também serve como referência visual para a tela final de CTA. |
| [imagens/ambiente.png](../imagens/ambiente.png) | **Cenário vertical 9:16 oficial do estúdio**, sem personagem, mesa escura reflexiva livre no centro, estante com LED azul-ciano e plantas à esquerda, janela com luz dourada à direita e bolinhas brancas com trevo verde nas laterais | **Ingredient / Frame de cenário principal** para o Google Labs Flow. Já está na proporção 9:16 pronta para Reels e com centro livre para o Trevin. |
| [imagens/trevin.png](../imagens/trevin.png) | **Logotipo completo da marca** (trevo 3D azul e verde com check verde-limão + texto "Jogos Bem Feitos") em fundo preto `#050505` (**não é o mascote robô**) | Overlay/tela final de marca na pós-produção (CapCut/Premiere). Não usar como referência do personagem Trevin. |
| [imagens/logo.png](../imagens/logo.png) | Símbolo isolado do logotipo (trevo azul e verde com check verde-limão e borda branca) em fundo branco | Marca d'água discreta, avatar, thumbnails e peças gráficas em pós-produção. |

### Ativo adicional recomendado para criar antes da primeira bateria no Flow

- **`imagens/trevin-ingredient-limpo.png`:** recorte de corpo inteiro do Trevin (com os dois pés visíveis) em fundo preto `#050505`, extraído de `gerados/social/2026/12/carrossels/06-12-trevin-explica-03/slide1.jpg` (removendo texto e logo). Como o wordmark em `imagens/logo-trevin.png` encosta na base dos pés, `slide1.jpg` gera o recorte mais limpo de corpo inteiro para subir na aba **Ingredients** do Google Labs Flow sem contaminação de texto.

---

## 2. Cenários Fixos da Série

Para que o público reconheça instantaneamente os Reels do Jogos Bem Feitos no feed, use apenas **3 cenários recorrentes** (além de b-rolls pontuais de dor cotidiana quando o roteiro pedir).

### Cenário A: Estúdio Oficial do Trevin (Principal, 9:16)
- **Ativo base:** [imagens/ambiente.png](../imagens/ambiente.png)
- **Quando usar:** aberturas (hooks), momentos em que o Trevin fala direto para a câmera, viradas de raciocínio e encerramentos calorosos.
- **Características fixas:**
  - Enquadramento vertical 9:16 em baixa profundidade de campo (fundo suavemente desfocado com bokeh cinematográfico).
  - Mesa moderna de superfície escura levemente texturizada e reflexiva em primeiro plano, com espaço central livre para o Trevin ficar de pé em escala de mesa (~20 a 25 cm aparentes).
  - Lado esquerdo: parede azul-petróleo escuro e prateleiras com fita de LED azul-ciano (`#009DFF`) e plantas verdes pendentes.
  - Lado direito: janela ampla de estúdio/escritório deixando entrar luz solar quente de fim de tarde (golden hour) sobre árvores e prédios muito desfocados lá fora.
  - Adereços sutis na mesa: duas esferas brancas brilhantes tipo bola de loteria com estampa de trevo de quatro folhas verde, desfocadas nas bordas esquerda e direita (nunca voando nem girando de forma mágica).
  - Reflexos na mesa: brilho frio azul/verde à esquerda encontrando reflexo dourado quente à direita.

#### Environment Lock pronto (Inglês, para Google Labs Flow)

```text
Setting: cozy modern dark tech studio desk in vertical 9:16 framing, shallow depth of field. Trevin stands centered on a dark textured reflective tabletop. On the left background, a dark slate-teal wall and dark shelves with soft glowing cyan-blue LED accent strip lighting and lush green potted plants. On the right background, a tall modern window with warm golden-hour afternoon sunlight pouring in over softly blurred city and foliage outside. Two white glossy lottery-style spheres stamped with subtle green four-leaf clovers rest out of focus on the far left and far right foreground edges of the table. Tabletop reflects cool cyan-blue on the left and warm golden sunlight on the right. Clean cinematic 3D film look, no text on walls, no floating objects.
```

---

### Cenário B: Palco Preto Minimalista (`#050505`)
- **Ativo base:** fundo `#050505` (mesma linguagem dos carrosséis publicados em `gerados/social/2026/12/` e de `imagens/logo-trevin.png`).
- **Quando usar:** encerramentos com CTA ("Link na bio", "Cria sua conta grátis"), cenas curtas de impacto de marca e transições limpas entre captura de tela do app e fala do Trevin.
- **Características fixas:**
  - Fundo preto profundo `#050505` com gradiente radial muito sutil em verde escuro (`#0D1713`) ou azul escuro (`#061824`) apenas para recortar a silhueta.
  - Muito espaço negativo ao redor do personagem.
  - Sem partículas exageradas, sem fumaça densa, sem grids cyberpunk.

#### Environment Lock pronto (Inglês, para Google Labs Flow)

```text
Setting: ultra-clean minimalist dark studio stage with deep matte black background (#050505) and subtle dark reflective floor surface. Soft controlled dual rim light highlighting Trevin (cyan-blue from the left, lime-green from the right). Generous negative space around the character, premium SaaS brand film aesthetic, no background clutter, no floating particles, no text or logos rendered in the video.
```

---

### Cenário C: Interface Real do Produto (App Web e Extensão na Caixa)
- **Referência completa da extensão:** [prompts-base/elements/prompt-caixa-extensao.md](../prompts-base/elements/prompt-caixa-extensao.md)
- **Regra de ouro para vídeo:** **não peça ao Google Labs Flow para inventar telas do app Jogos Bem Feitos ou da Caixa do zero em Text-to-Video.** Modelos de vídeo distorcem números, botões e textos em português.
- **Como produzir cenas de produto com qualidade profissional:**
  1. **Preferencial (melhor nitidez e zero erro):** grave a tela real do Jogos Bem Feitos (ou da extensão aberta ao lado do portal Loterias CAIXA) em 1080p/4K e faça zoom suave / destaque na edição (CapCut/Premiere).
  2. **Alternativa cinematográfica no Flow (Frames to Video):** tire um print limpo e nítido da tela real e use como **Start Frame** no Google Labs Flow apenas para um movimento sutil de câmera (ex.: push-in lento em monitor real de mesa), proibindo redesenho de texto ou surgimento de pop-ups.
- **Proporção obrigatória da extensão quando aparecer com a Caixa:** ~76% site Loterias CAIXA à esquerda (claro, azul/turquesa) e ~24% painel lateral da extensão Jogos Bem Feitos fixado à direita (tema escuro `#0D1713` com detalhes verdes `#6DDE00`). Nunca representar a extensão como janela flutuante ou tela de celular.

---

## 3. Paleta Oficial da Marca (Unidade Entre Reels e Carrosséis)

| Papel | Nome | Hex | Uso |
|---|---|---|---|
| Fundo principal | Preto profundo | `#050505` | Palco minimalista, capas, telas finais, legendas |
| Fundo de UI / Extensão | Verde grafite escuro | `#0D1713` | Cards da interface, painel da extensão |
| Corpo do Trevin | Grafite robótico | `#141A18` | Corpo fosco 3D do personagem |
| Cor primária esquerda | Azul elétrico / ciano | `#009DFF` (escuro `#006DDA`) | Lado esquerdo do visor, olho esquerdo, LED do estúdio |
| Cor primária direita | Verde-limão neon | `#6DDE00` (escuro `#2FBF1A`) | Lado direito do visor, olho direito, trevo do peito, palavras de destaque |
| Texto principal | Branco puro | `#FFFFFF` | Legendas e títulos na pós-produção |

**Proibido na paleta:** estética de cassino (dourado exagerado, vermelho neon de caça-níquel, roxo cyberpunk saturado, chuva de notas/moedas). O único toque quente permitido é a luz natural de fim de tarde entrando pela janela do estúdio (`ambiente.png`).

---

## 4. Assinatura de Áudio, Trilha e Legendas (Pós-Produção)

- **Trilha musical:** instrumental tecnológica, moderna, minimalista e limpa (pulso eletrônico suave ou lo-fi tech discreto). Volume sempre bem abaixo da voz (cerca de -18 dB a -22 dB relativo à narração) para a fala do Trevin ficar 100% inteligível.
- **Efeitos sonoros (SFX):** apenas toques sutis de interface (clique limpo, transição curta suave, micro-bip discreto quando o Trevin pisca ou levanta a mão). Nada de barulhos caricatos de desenho animado ou sino de caça-níquel.
- **Legendas e elementos visuais dos novos Reels (sempre dentro da Safe Zone oficial 1080 × 1920):**
  - Fonte sans-serif geométrica bold (`Plus Jakarta Sans` / `Inter Bold`, alinhada ao site e aos carrosséis).
  - Texto branco (`#FFFFFF`) com destaque pontual em verde-limão (`#6DDE00`) ou azul (`#009DFF`) em 1 ou 2 palavras-chave por frase.
  - **Margens obrigatórias em todos os novos Reels (`1080 × 1920`):**
    - Topo livre: **13% (`250 px`)**
    - Base livre: **24% (`460 px`)** em Reels orgânicos (ou **35% / `672 px`** se for peça paga para Meta Ads)
    - Laterais livres simétricas: **13% (`140 px`)** na esquerda e **13% (`140 px`)** na direita (evita poluição visual e protege contra a pilha de ícones da direita).
  - **Ordem vertical fixa dentro da zona segura (`X: 140..940 px`, `Y: 250..1460 px`):**
    1. Faixa superior (`Y: 250..500 px`): Título / Headline
    2. Faixa central (`Y: 500..1220 px`): Trevin ou visual principal
    3. Faixa inferior (`Y: 1240..1460 px`, `bottom: 460 px`): Legenda sincronizada.
