# Playbook de Produção: Google Labs Flow (Instagram Reels)

Este guia padroniza como transformar qualquer pauta de Reel em `planejamento/social/` em clipes consistentes no **Google Labs Flow (Veo)**, sem perda de identidade do Trevin e sem retrabalho.

---

## 1. Setup Inicial Fixo no Google Labs Flow

Configure uma única vez e reaproveite em todos os Reels da série:

1. **Formato do projeto:** vertical **9:16** (1080 x 1920 na exportação final do editor).
2. **Biblioteca de Ingredients (ativos fixos):**
   - `Trevin`: imagem limpa do Trevin em fundo preto `#050505` (recorte de `imagens/logo-trevin.png` sem o texto "Jogos Bem Feitos").
   - `Estudio_Trevin`: arquivo [imagens/ambiente.png](../imagens/ambiente.png) (já em 9:16 e sem texto).
3. **Regra de idioma do prompt:** escreva toda a descrição visual, câmera, iluminação e proibições em **inglês** (melhor obediência de identidade e física no Veo). Quando usar fala nativa no Flow, coloque apenas o texto falado entre aspas em **português brasileiro (pt-BR)**, especificando `Brazilian Portuguese`.

---

## 2. Escolha do Modo de Produção (Áudio Primeiro vs. Fala Nativa)

Existem dois modos válidos. Escolha conforme o tipo de vídeo:

### Modo A: Híbrido (Padrão Recomendado para os Reels de Dezembro/2026)
Alinhado diretamente com os roteiros já existentes em `planejamento/social/2026/12/reels/` (`*-audio-fala.md` e `*-audio-narracao.md`):

1. **Gere o áudio completo primeiro** em ferramenta de TTS/voz fixa do Trevin, lendo `*-audio-fala.md` como um áudio único e contínuo.
2. **Meça a duração real de cada fala** (não acelere a voz para caber num tempo fixo).
3. **Produza os visuais por tipo de cena:**
   - **Cenas com o Trevin (abertura, virada, CTA):** gere no Google Labs Flow usando `Ingredients to Video` (`Trevin` + `Estudio_Trevin` ou Palco Preto), **sem fala gerada pelo Veo** (`No spoken dialogue, silent performance with subtle studio room tone`), focado em expressão dos olhos e gestos naturais compatíveis com o tom daquela fala.
   - **Cenas de produto (gerador, estratégias, agrupamento, bolão, extensão):** grave a tela real do Jogos Bem Feitos (ou use print real como *Start Frame* em `Frames to Video` com zoom mínimo).
   - **Cenas de dor/contexto (ex.: grupo de WhatsApp caótico, bilhete antigo):** gere b-roll limpo no Flow ou animação limpa em edição.
4. **Monte no editor (CapCut/Premiere):** sincronize os clipes sobre a narração contínua, adicione trilha instrumental discreta, SFX sutis, legendas em PT-BR e o logotipo oficial ([imagens/trevin.png](../imagens/trevin.png)) no encerramento.

**Por que este modo é o padrão:** garante voz 100% idêntica entre todos os cortes do vídeo e entre todos os Reels do mês, além de nunca desalinhar a duração das falas.

### Modo B: Fala Nativa no Google Labs Flow (Veo 3 com Diálogo)
Use quando quiser criar um clipe curto rápido (6 a 8s) ou um teste de gancho/CTA direto no Flow sem TTS externo:

1. Limite cada geração de 8s a **no máximo 12 a 18 palavras faladas** (se passar disso, o Veo acelera a locução).
2. Inclua sempre o bloco de *Voice Lock* especificando voz masculina brasileira de assistente de IA, ritmo pausado e sem efeito robótico caricato.
3. Se a frase contiver o nome "Trevin", adicione instrução explícita de pronúncia: `(pronounced "tre-VIN", stress on the final syllable)`.
4. **Atenção:** ao encadear múltiplos clipes com fala nativa, verifique se o timbre permaneceu igual entre gerações; se variar, volte ao Modo A.

---

## 3. Regras Técnicas para Qualidade e Consistência no Flow

1. **Blocos de 6 a 8 segundos:** pense cada geração do Flow como um único plano cinematográfico com **1 ação clara** e **1 movimento de câmera**. Nunca tente enfiar 3 ações ou mudanças de cenário no mesmo clipe.
2. **Mude uma variável por vez:** ao continuar uma cena com *Frames to Video* ou *SceneBuilder*, troque apenas o ângulo de câmera OU o gesto do personagem, mantendo cenário e iluminação travados.
3. **Encadeamento limpo (Frames to Video):** quando uma cena do Trevin precisa durar mais que 8s ou mudar para um close mais fechado, extraia o último frame nítido do Clipe 1 e suba como **Start Frame** do Clipe 2.
4. **Zero texto gerado pelo Veo:** nunca peça para o Flow escrever títulos, legendas, números de loteria, nomes de estratégias ou "Link na bio" na imagem. Toda tipografia entra na pós-produção para garantir português perfeito e identidade visual idêntica aos carrosséis.
5. **Zona segura oficial do Instagram Reels (`1080 × 1920`, especificação Meta):**
   - **Topo (`14%` = `269 px`):** manter livre de textos, barra de progresso e elementos críticos (onde ficam o cabeçalho do Reels, botão voltar, câmera e recorte da tela do celular).
   - **Base (`35%` = `672 px` no padrão rigoroso Meta/Ads, ou mínimo absoluto de `25%` = `480 px` em Reels orgânicos):** onde o Instagram sobrepõe foto de perfil, `@username`, descrição/legenda, faixa de áudio e eventual botão de anúncio. *(Atenção: 15% embaixo, equivalente a 288 px, não é suficiente; ainda fica coberto pelo nome de usuário e descrição.)*
   - **Laterais (`6%` = `65 px` na esquerda e topo direito):** proteção contra corte em telas mais estreitas.
   - **Quadrante inferior direito (`120 a 150 px` da borda direita, ~12% a 14%):** onde fica a pilha vertical de ícones de interação (Curtir, Comentar, Enviar, Salvar e Áudio). Evite colocar textos ou valores importantes encostados nessa margem.
   - **Área útil 100% blindada (padrão rigoroso Meta):** caixa central de `950 × 979 px` (`X: 65 a 1015 px`, `Y: 269 a 1248 px`). No Flow, mantenha a cabeça e o visor do Trevin centralizados dentro dessa faixa.

---

## 4. Estrutura Obrigatória de Prompt (5 Blocos Fixos)

Todo prompt criado para o Google Labs Flow deve seguir exatamente esta ordem:

```text
[MODO E ATIVOS NO FLOW]
Mode: Ingredients to Video (ou Frames to Video) | Aspect Ratio: 9:16
Attach Ingredients: Trevin + Estudio_Trevin (ou Start Frame específico)

[1. SUBJECT / LOCKED IDENTITY BLOCK]
(Colar literalmente o Locked Identity Block em inglês de cerebro/personagens/trevin.md)

[2. EXPRESSION & ACTION]
(Definir o formato exato dos olhos no visor + 1 gesto simples + postura)

[3. SETTING / ENVIRONMENT LOCK]
(Colar o Environment Lock de cerebro/cenarios-e-ativos.md: Estúdio Oficial ou Palco Preto)

[4. CAMERA, FRAMING & LIGHTING]
(Enquadramento 9:16 respeitando zona segura + 1 movimento suave de câmera + iluminação bicolor)

[5. AUDIO & NEGATIVE CONSTRAINTS]
(Modo A silencioso/ambiente OU Modo B com Voice Lock e fala em PT-BR + lista de proibições)
```

---

## 5. Templates Prontos para Copiar no Google Labs Flow

### Template 1: Gancho / Abertura com Trevin no Estúdio (Modo A, sem fala)

- **Flow Mode:** `Ingredients to Video` (9:16)
- **Ingredients anexados:** `Trevin` + `Estudio_Trevin` (`imagens/ambiente.png`)

```text
Trevin, a compact 3D premium robotic AI mascot with a matte dark graphite-black body (#141A18) and subtle panel seam lines. Large rounded organic rectangular black glossy glass visor face with NO mouth and NO nose, framed by a thick 3D glowing neon bezel transitioning smoothly from electric cyan-blue on the viewer's left to luminous lime-green on the viewer's right. Inside the dark visor are two simple glowing digital eyes: the viewer's left eye in bright cyan-blue and the viewer's right eye in soft lime-green. Arranged radially behind his head is a sculptural dark 3D crown of 6 to 7 rounded clover-like petals decorated with fine glowing electronic PCB circuit traces (cyan-blue on the left petals, lime-green on the right petals). Compact rounded torso with a glowing lime-green four-leaf clover emblem centered on his chest, short chunky robotic arms with rounded stylized glove hands (three rounded fingers and thumb), short stubby legs, and large rounded dome feet. Consistent dual rim lighting: cool cyan-blue on the left side and luminous lime-green on the right side. Preserve exact face shape, visor, clover circuit crown, chest clover, colors, and body proportions in every frame.

Expression and action: Trevin's glowing digital eyes appear as inquisitive rounded vertical ovals (left cyan-blue, right lime-green). He looks directly at the camera, tilts his head slightly to the side with an alert friendly curiosity, blinks softly once, and raises one rounded robotic hand in a calm open-palm gesture as if calling the viewer's attention. Subtle pulsing glow along his petal circuit traces and chest clover.

Setting: cozy modern dark tech studio desk in vertical 9:16 framing, shallow depth of field. Trevin stands centered on a dark textured reflective tabletop. On the left background, a dark slate-teal wall and dark shelves with soft glowing cyan-blue LED accent strip lighting and lush green potted plants. On the right background, a tall modern window with warm golden-hour afternoon sunlight pouring in over softly blurred city and foliage outside. Two white glossy lottery-style spheres stamped with subtle green four-leaf clovers rest out of focus on the far left and far right foreground edges of the table. Tabletop reflects cool cyan-blue on the left and warm golden sunlight on the right.

Camera and framing: Vertical 9:16 medium shot, Trevin centered in the middle-upper safe zone (head well away from top and bottom edges for Instagram Reels UI). Slow, smooth cinematic push-in toward Trevin, 35mm filmic shallow depth of field, crisp 3D render quality.

Audio: No spoken dialogue, no voice, no music. Subtle quiet modern room tone with a very faint soft tech hum.

Avoid: mouth, lips, nose, ears, hair, human fingers, human skin, plush toy look, text on walls, subtitles, captions, logos, UI overlays, floating numbers, flying lottery balls, money, coins, casino aesthetic, cyberpunk clutter, character redesign.
```

---

### Template 2: Virada / Explicação Confiante com Trevin (Modo A ou Modo B)

- **Flow Mode:** `Ingredients to Video` ou `Frames to Video` (continuando o frame final do Template 1)
- **Ingredients anexados:** `Trevin` + `Estudio_Trevin`

```text
[Colar o Locked Identity Block completo de cerebro/personagens/trevin.md]

Expression and action: Trevin's glowing digital eyes transition smoothly into happy curved upward arcs (left cyan-blue, right lime-green), conveying calm confidence and intelligence. He nods smoothly once toward the camera and lifts his right robotic glove hand (viewer's right) into a steady confident thumbs-up gesture, keeping his posture grounded and natural. Subtle clean shimmer moving through the glowing PCB circuits on his clover crown.

[Colar o Environment Lock do Estúdio Oficial de cerebro/cenarios-e-ativos.md]

Camera and framing: Vertical 9:16 medium close-up, Trevin centered in the Reels safe zone. Very gentle steady camera drift slightly upward and inward, soft bokeh background, clean dual rim lighting (cyan-blue left, lime-green and warm window rim right).

Audio (escolher 1 opção):
- Opção Modo A (padrão): No spoken dialogue, no voice, no music. Soft subtle room tone only.
- Opção Modo B (fala nativa): Trevin speaks calmly in Brazilian Portuguese (pt-BR) with a clear, natural young-adult male AI assistant voice, slight clean synthetic texture (not cartoonish robot, not rushed announcer), saying: "{{FALA_CURTA_PT_BR}}". Subtle minimal tech room tone, no background music.

Avoid: mouth, lips, nose, ears, hair, human fingers, text, subtitles, logos, social media icons, floating numbers, flying coins, casino aesthetic, erratic fast movement, character redesign.
```

---

### Template 3: B-Roll Contextual de Dor Cotidiana (Sem Trevin)

Use para cenas rápidas de identificação (ex.: grupo de WhatsApp desorganizado, gaveta com bilhete antigo, lista confusa antes da virada do produto).

- **Flow Mode:** `Text to Video` (9:16)

```text
Vertical 9:16 cinematic commercial b-roll shot. {{DESCRICAO_DA_CENA_COTIDIANA_EM_INGLES}} (e.g., close-up over-the-shoulder shot of a person in a softly lit modern Brazilian living room opening a desk drawer, finding an old crumpled paper ticket, pausing with a mildly confused expression). Realistic natural lighting with subtle cool dark shadows and warm practical accent light, shallow depth of field, clean modern SaaS commercial aesthetic, realistic motion, 35mm lens look.

Camera: Smooth subtle handheld or gentle slow push-in, clean composition with center focus and clear Instagram Reels safe margins.

Audio: No spoken dialogue, no voice, no music. Natural quiet ambient sound matching the action.

Avoid: readable gibberish text, distorted letters, subtitles, logos, exaggerated cartoon acting, casino visuals, flying money, flashing neon, chaotic camera shake.
```

---

### Template 4: Fechamento / CTA no Palco Preto Minimalista

- **Flow Mode:** `Ingredients to Video` (9:16)
- **Ingredients anexados:** `Trevin` (versão limpa em fundo preto)

```text
[Colar o Locked Identity Block completo de cerebro/personagens/trevin.md]

Expression and action: Trevin stands slightly above the lower third, leaving clean dark negative space below him for post-production logo placement. His glowing eyes form warm happy upward arcs (left cyan-blue, right lime-green). He gives a friendly slight nod and a subtle confident thumbs-up, holding a clean steady pose for the final seconds. Soft luminous pulse on the lime-green four-leaf clover on his chest.

Setting: ultra-clean minimalist dark studio stage with deep matte black background (#050505) and subtle dark reflective floor surface. Soft controlled dual rim light highlighting Trevin (cyan-blue from the left, lime-green from the right). Generous negative space around the character, premium SaaS brand film aesthetic, no background clutter.

Camera and framing: Vertical 9:16 medium shot, Trevin centered slightly high in the safe zone so the bottom area remains open black space. Very slow smooth pull-back revealing clean dark negative space around him.

Audio: No spoken dialogue, no voice, no music. Clean silent studio ambience.

Avoid: text, subtitles, rendered logos, social media icons, mouth, nose, ears, hair, floating particles, cyberpunk grids, casino visuals, character redesign.
```

*(Na pós-produção, sobreponha [imagens/trevin.png](../imagens/trevin.png) ou o texto do CTA limpo na área escura inferior.)*

---

## 6. Checklist de QA Antes de Exportar o Reel

- [ ] **Identidade do Trevin intacta:** sem boca/nariz, olhos esquerdo azul e direito verde, coroa de circuitos e trevo no peito preservados em todos os clipes.
- [ ] **Sem texto quebrado da IA:** nenhuma palavra borrada na parede, tela ou legenda gerada pelo Veo.
- [ ] **Voz consistente e natural:** ritmo pausado, timbre de assistente de IA PT-BR, pronúncia **tre-VIN** conferida (se citada).
- [ ] **Zona segura respeitada:** rosto do Trevin e legendas fora das áreas cobertas pelos ícones e descrição do Instagram.
- [ ] **Unidade visual do feed:** paleta `#050505` + `#009DFF` + `#6DDE00` coerente com os carrosséis publicados.
- [ ] **Compliance checado:** nenhuma promessa de prêmio, previsão de números ou aumento de chance de ganhar.
