# Guia de Produção (Google Labs Flow): Reel 12/12, "aleatório não é variedade"

> **Base editorial:** [12-12-gerador-ia-teaser.md](../12-12-gerador-ia-teaser.md), [12-12-audio-fala.md](../12-12-audio-fala.md) e [12-12-audio-narracao.md](../12-12-audio-narracao.md).
> **Padrões aplicados:** [cerebro/personagens/trevin.md](../../../../../../cerebro/personagens/trevin.md), [cerebro/cenarios-e-ativos.md](../../../../../../cerebro/cenarios-e-ativos.md) e [cerebro/padrao-google-labs-flow.md](../../../../../../cerebro/padrao-google-labs-flow.md).

---

## 1. Setup no Google Labs Flow (antes de gerar o primeiro clipe)

1. Crie um projeto no Google Labs Flow com proporção **9:16 (Portrait)**.
2. Suba na aba **Ingredients**:
   - **`Trevin`:** recorte limpo de corpo inteiro do Trevin em fundo preto `#050505` (recomendado recortar de `gerados/social/2026/12/carrossels/06-12-trevin-explica-03/slide1.jpg`, removendo o título, o selo `1 / 6` e o logo). Se quiser testar agora sem recortar nada, suba `imagens/trevin1.png`, mas observe o fundo esquerdo para garantir que o Veo não tente copiar o texto da parede.
   - **`Estudio_Trevin`:** [imagens/ambiente.png](../../../../../../imagens/ambiente.png) (já está em 9:16 e limpo).

---

## 2. Dois Jeitos de Usar Estes Prompts Hoje

- **Para testar rápido agora no Flow (Modo B, Fala Nativa):** cada arquivo de cena tem um bloco **Modo B (Teste com Fala Nativa no Flow)** já com o *Voice Lock* em PT-BR e a frase certa para ~8s. Comece testando `01-cena-gancho-trevin.md` e `04-cena-cta-final.md` para validar a aparência, os gestos e a voz do Trevin.
- **Para montar a versão final do Reel (Modo A, Híbrido recomendado):** gere a narração completa de [12-12-audio-fala.md](../12-12-audio-fala.md) como áudio contínuo primeiro (para manter voz 100% igual do segundo 0 ao 45), use os blocos **Modo A (Visual Silencioso no Flow)** para os clipes do Trevin e intercale com as gravações reais do gerador descritas em [05-guia-gravacao-tela-produto.md](05-guia-gravacao-tela-produto.md).

---

## 3. Mapa Completo do Reel (Fala -> Cena -> Origem)

| Tempo aprox. | Fala (`12-12-audio-fala.md`) | Origem visual | Arquivo |
|---|---|---|---|
| **0s a 7s** | **Fala 1 e 2:** "Se você gera vários jogos e deixa tudo no aleatório, pode estar cometendo um erro. Porque aleatório não significa variedade." | **Google Labs Flow** (Trevin no Estúdio, alerta amigável) | [01-cena-gancho-trevin.md](01-cena-gancho-trevin.md) |
| **7s a 14s** | **Fala 3:** "Você pode gerar 10, 20, 30 jogos e acabar repetindo características muito parecidas entre eles." | **Gravação real de tela** (Gerador no modo aleatório) | [05-guia-gravacao-tela-produto.md](05-guia-gravacao-tela-produto.md) |
| **14s a 17s** | **Fala 4:** "É por isso que eu não trabalho de um jeito só." | **Google Labs Flow** (Trevin no Estúdio, virada confiante) | [02-cena-virada-trevin.md](02-cena-virada-trevin.md) |
| **17s a 20s** | **Fala 5:** "Eu tenho cinco estratégias diferentes para montar seus jogos." | **Gravação real de tela** (Lista das 5 estratégias) | [05-guia-gravacao-tela-produto.md](05-guia-gravacao-tela-produto.md) |
| **20s a 30s** | **Fala 6:** "Posso buscar equilíbrio estatístico, controlar a repetição de números do último concurso, analisar tendências recentes ou até procurar padrões semelhantes aos que já apareceram em sorteios anteriores." | **Gravação real de tela** (4 cortes rápidos e uniformes, 1 por estratégia) | [05-guia-gravacao-tela-produto.md](05-guia-gravacao-tela-produto.md) |
| **30s a 34s** | **Fala 7:** "Cada estratégia olha para os números de um jeito diferente." | **Gravação real de tela** (Jogos de estratégias diferentes lado a lado) | [05-guia-gravacao-tela-produto.md](05-guia-gravacao-tela-produto.md) |
| **34s a 42s** | **Fala 8:** "Porque se você vai fazer vários jogos, faz muito mais sentido dar uma lógica ao conjunto do que simplesmente jogar números aleatórios." | **Gravação real de tela** (lote organizado) + **Flow opcional** (Trevin fechando o raciocínio) | [03-cena-conclusao-trevin.md](03-cena-conclusao-trevin.md) e [05-guia-gravacao-tela-produto.md](05-guia-gravacao-tela-produto.md) |
| **42s a 45s** | **Fala 9:** "Eu sou o Trevin. Me segue pra mais dicas." | **Google Labs Flow** (Trevin no Palco Preto `#050505` + logo na edição) | [04-cena-cta-final.md](04-cena-cta-final.md) |

---

## 4. Ordem de Teste Recomendada

1. Gere primeiro [01-cena-gancho-trevin.md](01-cena-gancho-trevin.md) usando `Ingredients to Video`. Confira o checklist anti-drift (sem boca, olho esquerdo azul-ciano, olho direito verde-limão, coroa de circuitos intacta, trevo no peito).
2. Aprovou o Clipe 1? Extraia um frame nítido dele para usar em [02-cena-virada-trevin.md](02-cena-virada-trevin.md) (via `Frames to Video`) ou gere com os mesmos *Ingredients* para testar a consistência entre cenas.
3. Gere [04-cena-cta-final.md](04-cena-cta-final.md) no Palco Preto (`#050505`) para validar o fechamento com espaço livre para [imagens/trevin.png](../../../../../../imagens/trevin.png).
4. Se gostar do ritmo e quiser mais presença do Trevin antes do CTA, gere também [03-cena-conclusao-trevin.md](03-cena-conclusao-trevin.md).
5. Grave as telas reais seguindo [05-guia-gravacao-tela-produto.md](05-guia-gravacao-tela-produto.md) e junte tudo no CapCut/Premiere com legendas em PT-BR (`#FFFFFF` com destaque em `#6DDE00`).
