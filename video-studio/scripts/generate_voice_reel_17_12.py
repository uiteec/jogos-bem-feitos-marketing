import base64
import json
import math
import os
import re
import struct
import subprocess
import sys
import urllib.error
import urllib.request
import wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO_ROOT = os.path.dirname(ROOT)
ENV_PATH = os.path.join(REPO_ROOT, ".env")
PUBLIC_DIR = os.path.join(ROOT, "public")
OUT_DIR = os.path.join(ROOT, "src", "reels", "Reel1712")
TIMINGS_TS = os.path.join(OUT_DIR, "timings.ts")

# Split into clean caption-sized phrases while sending the exact continuous script to ElevenLabs
LINES_SPEC = [
    {
        "id": 1,
        "scene": "hook_a",
        "caption": "Tem gente que só joga nas dezenas que mais saíram.",
        "highlightWords": ["mais", "saíram"],
    },
    {
        "id": 2,
        "scene": "hook_b",
        "caption": "Tem gente que só joga nas atrasadas.",
        "highlightWords": ["atrasadas"],
    },
    {
        "id": 3,
        "scene": "hook_c",
        "caption": "Os dois estão apostando tudo num palpite só.",
        "highlightWords": ["tudo", "palpite", "só"],
    },
    {
        "id": 4,
        "scene": "heat_intro",
        "caption": "Eu olho os últimos concursos e separo as dezenas em quatro grupos.",
        "highlightWords": ["quatro", "grupos"],
    },
    {
        "id": 5,
        "scene": "heat_quentes",
        "caption": "Quentes, que saíram bastante.",
        "highlightWords": ["Quentes"],
    },
    {
        "id": 6,
        "scene": "heat_neutras",
        "caption": "Neutras, na média.",
        "highlightWords": ["Neutras"],
    },
    {
        "id": 7,
        "scene": "heat_atrasadas",
        "caption": "Atrasadas, que não aparecem faz tempo.",
        "highlightWords": ["Atrasadas"],
    },
    {
        "id": 8,
        "scene": "heat_frias",
        "caption": "E frias, que quase não deram as caras.",
        "highlightWords": ["frias"],
    },
    {
        "id": 9,
        "scene": "result_a",
        "caption": "Na Lotofácil saem 15 das 25 dezenas.",
        "highlightWords": ["15", "25"],
    },
    {
        "id": 10,
        "scene": "result_b",
        "caption": "Um resultado quase nunca vem só de quentes ou só de atrasadas.",
        "highlightWords": ["quentes", "atrasadas"],
    },
    {
        "id": 11,
        "scene": "result_c",
        "caption": "Vem misturado.",
        "highlightWords": ["misturado"],
    },
    {
        "id": 12,
        "scene": "gen_a",
        "caption": "Então eu monto o seu jogo misturando os quatro grupos, na proporção certa.",
        "highlightWords": ["quatro", "grupos", "proporção"],
    },
    {
        "id": 13,
        "scene": "gen_b",
        "caption": "E ainda dou uma nota de 0 a 100 pra você ver o quanto ele seguiu a estratégia.",
        "highlightWords": ["nota", "0", "100", "estratégia"],
    },
    {
        "id": 14,
        "scene": "honest_a",
        "caption": "Sorteio é sorteio, nenhuma dezena tem mais chance que outra.",
        "highlightWords": ["Sorteio", "sorteio"],
    },
    {
        "id": 15,
        "scene": "honest_b",
        "caption": "A diferença é que você para de jogar no impulso e passa a jogar com critério.",
        "highlightWords": ["impulso", "critério"],
    },
    {
        "id": 16,
        "scene": "cta",
        "caption": "Testa a Tendência Histórica. Link na bio.",
        "highlightWords": ["Tendência", "Histórica", "bio"],
    },
]


def load_env(path):
    env = {}
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def api_request(url, api_key, method="GET", payload=None):
    headers = {
        "xi-api-key": api_key,
        "Accept": "application/json",
    }
    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {e.code} on {url}: {body}")


def probe_duration(path):
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def build_full_script():
    # Exact 6 paragraphs from 17-12-audio-fala.md
    return "\n\n".join(
        [
            "Tem gente que só joga nas dezenas que mais saíram. Tem gente que só joga nas atrasadas. Os dois estão apostando tudo num palpite só.",
            "Eu olho os últimos concursos e separo as dezenas em quatro grupos. Quentes, que saíram bastante. Neutras, na média. Atrasadas, que não aparecem faz tempo. E frias, que quase não deram as caras.",
            "Na Lotofácil saem 15 das 25 dezenas. Um resultado quase nunca vem só de quentes ou só de atrasadas. Vem misturado.",
            "Então eu monto o seu jogo misturando os quatro grupos, na proporção certa. E ainda dou uma nota de 0 a 100 pra você ver o quanto ele seguiu a estratégia.",
            "Sorteio é sorteio, nenhuma dezena tem mais chance que outra. A diferença é que você para de jogar no impulso e passa a jogar com critério.",
            "Testa a Tendência Histórica. Link na bio.",
        ]
    )


def align_lines_from_chars(chars, starts, ends):
    full_str = "".join(chars)
    full_lower = full_str.lower()
    results = []
    search_pos = 0
    for item in LINES_SPEC:
        target = item["caption"]
        idx = full_lower.find(target.lower(), search_pos)
        if idx == -1:
            prefix = re.sub(r"[^\w\s]", "", target.lower())[:14].strip()
            idx = full_lower.find(prefix, search_pos)
        if idx == -1:
            raise RuntimeError(f"Could not align line {item['id']}: {target}")
        end_idx = min(len(chars) - 1, idx + len(target) - 1)
        s_i = idx
        while s_i < end_idx and chars[s_i].isspace():
            s_i += 1
        e_i = end_idx
        while e_i > s_i and chars[e_i].isspace():
            e_i -= 1
        results.append(
            {
                **item,
                "start": round(starts[s_i], 3),
                "end": round(ends[e_i], 3),
            }
        )
        search_pos = max(search_pos, e_i + 1)
    return results


def generate_ui_tick_sfx():
    tick_wav = os.path.join(PUBLIC_DIR, "_ui-tick.wav")
    tick_mp3 = os.path.join(PUBLIC_DIR, "ui-tick.mp3")
    sr = 44100
    dur = 0.09
    n = int(sr * dur)
    with wave.open(tick_wav, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        buf = bytearray()
        for i in range(n):
            t = i / sr
            env = math.exp(-t * 55.0)
            s = (
                math.sin(2.0 * math.pi * 1180.0 * t) * 0.55
                + math.sin(2.0 * math.pi * 2360.0 * t) * 0.25
            ) * env * 0.45
            val = int(max(-1.0, min(1.0, s)) * 32767)
            buf += struct.pack("<hh", val, val)
        wf.writeframes(buf)
    subprocess.run(
        ["ffmpeg", "-y", "-i", tick_wav, "-b:a", "128k", tick_mp3],
        capture_output=True,
        check=True,
    )
    os.remove(tick_wav)


def write_timings_ts(lines, total_duration):
    fps = 30
    total_frames = math.ceil((total_duration + 0.75) * fps)

    def mid_frame(idx_a, idx_b):
        return round(((lines[idx_a]["end"] + lines[idx_b]["start"]) / 2.0) * fps)

    # 6 scenes matching the 6 Falas
    s1_end = mid_frame(2, 3)    # after Fala 1 (idx 0..2)
    s2_end = mid_frame(7, 8)    # after Fala 2 (idx 3..7)
    s3_end = mid_frame(10, 11)  # after Fala 3 (idx 8..10)
    s4_end = mid_frame(12, 13)  # after Fala 4 (idx 11..12)
    s5_end = mid_frame(14, 15)  # after Fala 5 (idx 13..14)

    # Exact internal cues relative to each scene's start frame
    s1_atrasadas = max(10, round(lines[1]["start"] * fps) - 3)
    s1_palpite = max(20, round(lines[2]["start"] * fps) - 3)

    s2_quentes = max(10, round(lines[4]["start"] * fps) - s1_end - 2)
    s2_neutras = max(s2_quentes + 10, round(lines[5]["start"] * fps) - s1_end - 2)
    s2_atrasadas = max(s2_neutras + 10, round(lines[6]["start"] * fps) - s1_end - 2)
    s2_frias = max(s2_atrasadas + 10, round(lines[7]["start"] * fps) - s1_end - 2)

    s3_misturado = max(20, round(lines[10]["start"] * fps) - s2_end - 3)
    s4_score = max(20, round(lines[12]["start"] * fps) - s3_end - 3)
    s5_criterio = max(20, round(lines[14]["start"] * fps) - s4_end - 3)

    os.makedirs(OUT_DIR, exist_ok=True)
    lines_json = json.dumps(lines, ensure_ascii=False, indent=2)
    ts = f"""export interface CaptionLine {{
  id: number;
  scene: string;
  caption: string;
  start: number;
  end: number;
  highlightWords?: string[];
}}

export const REEL_17_12_FPS = {fps};
export const REEL_17_12_DURATION_FRAMES = {total_frames};

export const REEL_17_12_LINES: CaptionLine[] = {lines_json};

// Scene frame boundaries (exact sync with ElevenLabs Marcus timestamps)
export const SCENE_17_12_TIMINGS = {{
  s1Start: 0,
  s1End: {s1_end},
  s2Start: {s1_end},
  s2End: {s2_end},
  s3Start: {s2_end},
  s3End: {s3_end},
  s4Start: {s3_end},
  s4End: {s4_end},
  s5Start: {s4_end},
  s5End: {s5_end},
  s6Start: {s5_end},
  s6End: {total_frames},
  s1AtrasadasFrame: {s1_atrasadas},
  s1PalpiteFrame: {s1_palpite},
  s2Groups: [{s2_quentes}, {s2_neutras}, {s2_atrasadas}, {s2_frias}] as readonly [number, number, number, number],
  s3MisturadoFrame: {s3_misturado},
  s4ScoreFrame: {s4_score},
  s5CriterioFrame: {s5_criterio},
}} as const;
"""
    with open(TIMINGS_TS, "w", encoding="utf-8") as f:
        f.write(ts)

    print(f"Updated {TIMINGS_TS} (total_frames={total_frames}, duration={total_duration:.2f}s)")
    print(f"Scenes: s1End={s1_end}, s2End={s2_end}, s3End={s3_end}, s4End={s4_end}, s5End={s5_end}")
    print(f"Cues: s1=({s1_atrasadas},{s1_palpite}), s2Groups=({s2_quentes},{s2_neutras},{s2_atrasadas},{s2_frias}), s3Misturado={s3_misturado}, s4Score={s4_score}, s5Criterio={s5_criterio}")


def main():
    env = load_env(ENV_PATH)
    api_key = env.get("ELEVENLABS_API_KEY") or os.environ.get("ELEVENLABS_API_KEY", "")
    voice_id = env.get("ELEVENLABS_VOICE_ID") or "y0s2ExEMuum3muUnA6Zd"
    model_id = env.get("ELEVENLABS_MODEL_ID") or "eleven_v4"

    if not api_key:
        print("ERRO: ELEVENLABS_API_KEY vazia em .env na raiz", file=sys.stderr)
        sys.exit(1)

    print(f"Generating Reel 17/12 narration | voice={voice_id} | model={model_id}")
    script_text = build_full_script()
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128"
    payload = {
        "text": script_text,
        "model_id": model_id,
        "language_code": "pt",
        "voice_settings": {
            "stability": 0.50,
            "similarity_boost": 0.43,
        },
    }

    resp = api_request(url, api_key, method="POST", payload=payload)
    audio_b64 = resp.get("audio_base64")
    alignment = resp.get("alignment") or resp.get("normalized_alignment")
    if not audio_b64 or not alignment:
        raise RuntimeError(f"Unexpected ElevenLabs response keys: {list(resp.keys())}")

    raw_mp3 = os.path.join(PUBLIC_DIR, "reel-17-12-narration-raw.mp3")
    final_mp3 = os.path.join(PUBLIC_DIR, "reel-17-12-narration.mp3")
    with open(raw_mp3, "wb") as f:
        f.write(base64.b64decode(audio_b64))

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            raw_mp3,
            "-af",
            "loudnorm=I=-15:TP=-1.5:LRA=8",
            "-ar",
            "44100",
            "-ac",
            "2",
            "-b:a",
            "192k",
            final_mp3,
        ],
        capture_output=True,
        check=True,
    )
    os.remove(raw_mp3)

    archive_dir = r"E:\git\jogos\jogos-bem-feitos-marketing\gerados\social\2026\12\reels\17-12-estrategia-tendencia-historica"
    os.makedirs(archive_dir, exist_ok=True)
    archive_mp3 = os.path.join(archive_dir, "narracao-marcus-elevenlabs.mp3")
    with open(final_mp3, "rb") as src, open(archive_mp3, "wb") as dst:
        dst.write(src.read())

    generate_ui_tick_sfx()
    total_dur = probe_duration(final_mp3)
    lines = align_lines_from_chars(
        alignment["characters"],
        alignment["character_start_times_seconds"],
        alignment["character_end_times_seconds"],
    )
    write_timings_ts(lines, total_dur)
    print(f"Saved official Marcus narration: {archive_mp3} ({total_dur:.2f}s)")


if __name__ == "__main__":
    main()
