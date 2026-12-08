"""Atualiza o conteúdo completo das peças dentro do HTML de calendário de um mês.

Lê todos os .md de cada pasta de peça (reels/ e carrossels/, ignorando prompts/)
e grava o texto dentro do HTML, entre os marcadores CONTEUDO:INICIO e CONTEUDO:FIM.

Uso (a partir da raiz do repositório):
    python planejamento/social/atualizar-calendario.py planejamento/social/2026/12/calendario-dezembro-2026.html
"""
import json
import pathlib
import re
import sys

INICIO = "/*CONTEUDO:INICIO*/"
FIM = "/*CONTEUDO:FIM*/"


def tipo_do_arquivo(nome: str) -> str:
    if "audio-fala" in nome:
        return "fala"
    if "audio-narracao" in nome:
        return "narracao"
    if "descricao-postagem" in nome:
        return "descricao"
    return "pauta"


def main() -> None:
    html_path = pathlib.Path(sys.argv[1]).resolve()
    mes_dir = html_path.parent
    conteudo = {}
    for tipo_dir in ("reels", "carrossels"):
        for peca in sorted((mes_dir / tipo_dir).glob("*/")):
            arquivos = {}
            for md in sorted(peca.glob("*.md")):
                arquivos[tipo_do_arquivo(md.name)] = md.read_text(encoding="utf-8")
            if arquivos:
                conteudo[f"{tipo_dir}/{peca.name}"] = arquivos

    html = html_path.read_text(encoding="utf-8")
    if INICIO not in html or FIM not in html:
        sys.exit(f"Marcadores {INICIO} / {FIM} não encontrados em {html_path}")
    dados = json.dumps(conteudo, ensure_ascii=False, indent=1).replace("</", "<\\/")
    bloco = f"{INICIO}\nconst CONTEUDO = {dados};\n{FIM}"
    html = re.sub(re.escape(INICIO) + r".*?" + re.escape(FIM), lambda _: bloco, html, flags=re.S)
    html_path.write_text(html, encoding="utf-8")
    print(f"{len(conteudo)} peças atualizadas em {html_path.name}")


if __name__ == "__main__":
    main()
