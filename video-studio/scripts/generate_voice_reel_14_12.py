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
OUT_DIR = os.path.join(ROOT, "src", "reels", "Reel1412")
TIMINGS_TS = os.path.join(OUT_DIR, "timings.ts")
ENVELOPE_TS = os.path.join(OUT_DIR, "audioEnvelope.ts")
ARCHIVE_DIR = os.path.join(
    REPO_ROOT,
    "gerados",
    "social",
    "2026",
    "12",
    "reels",
    "14-12-estrategia-repeticao-equilibrada",
)

FPS = 30
SPEED = 1.08

# Exact phrases from planejamento/social/2026/12/reels/14-12-estrategia-repeticao-equilibrada/14-12-audio-fala.md
LINES_SPEC = [
    {
        "id": 1,
        "scene": "hook",
        "caption": "Por que repetir dezenas do concurso anterior não é chute.",
        "highlightWords": ["repetir", "dezenas", "chute"],
    },
    {
        "id": 2,
        "scene": "strategy",
        "caption": "A Repetição Equilibrada reproduz uma técnica de fechamento real.",
        "highlightWords": ["Repetição", "Equilibrada", "fechamento", "real"],
    },
    {
        "id": 3,
        "scene": "reuse",
        "caption": "Eu reaproveito parte das dezenas do último concurso,",
        "highlightWords": ["reaproveito", "último", "concurso"],
    },
    {
        "id": 4,
        "scene": "coverage_sum",
        "caption": "com cobertura e soma dentro de faixas testadas estatisticamente.",
        "highlightWords": ["cobertura", "soma", "estatisticamente"],
    },
    {
        "id": 5,
        "scene": "pain_manual",
        "caption": "Montar 10 ou 20 jogos assim na mão dá trabalho e sempre escapa erro.",
        "highlightWords": ["10", "20", "mão", "erro"],
    },
    {
        "id": 6,
        "scene": "batch_caixa",
        "caption": "Aqui eu gero o lote pronto em segundos e ainda te ajudo a preencher direto na Caixa.",
        "highlightWords": ["lote", "segundos", "preencher", "Caixa"],
    },
    {
        "id": 7,
        "scene": "cta",
        "caption": "Cria sua conta grátis e testa agora. Link na bio.",
        "highlightWords": ["conta", "grátis", "bio"],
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
    # Exact 5 paragraphs from 14-12-audio-fala.md
    return "\n\n".join(
        [
            "Por que repetir dezenas do concurso anterior não é chute.",
            "A Repetição Equilibrada reproduz uma técnica de fechamento real.",
            "Eu reaproveito parte das dezenas do último concurso, com cobertura e soma dentro de faixas testadas estatisticamente.",
            "Montar 10 ou 20 jogos assim na mão dá trabalho e sempre escapa erro. Aqui eu gero o lote pronto em segundos e ainda te ajudo a preencher direto na Caixa.",
            "Cria sua conta grátis e testa agora. Link na bio.",
        ]
    )


def find_phrase_start(full_lower, chars, starts, phrase, start_from=0):
    idx = full_lower.find(phrase.lower(), start_from)
    if idx == -1:
        return None
    while idx < len(chars) - 1 and chars[idx].isspace():
        idx += 1
    return starts[idx]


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
                "start": round(starts[s_i] / SPEED, 3),
                "end": round(ends[e_i] / SPEED, 3),
            }
        )
        search_pos = max(search_pos, e_i + 1)
    return results, full_lower


def extract_audio_envelope(mp3_path, total_frames):
    tmp_wav = os.path.join(ROOT, "_tmp_env_14_12.wav")
    subprocess.run(
        ["ffmpeg", "-y", "-i", mp3_path, "-ac", "1", "-ar", "16000", tmp_wav],
        capture_output=True,
        check=True,
    )
    with wave.open(tmp_wav, "rb") as wf:
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    os.remove(tmp_wav)

    samples = struct.unpack(f"<{len(raw)//2}h", raw)
    spf = sr / FPS
    rms_list = []
    for f in range(total_frames):
        i0 = int(f * spf)
        i1 = min(len(samples), int((f + 1) * spf))
        if i0 >= len(samples) or i1 <= i0:
            rms_list.append(0.0)
            continue
        seg = samples[i0:i1]
        rms = math.sqrt(sum(s * s for s in seg) / len(seg)) / 32768.0
        rms_list.append(rms)

    sorted_nz = sorted(v for v in rms_list if v > 0.005)
    p92 = sorted_nz[int(len(sorted_nz) * 0.92)] if sorted_nz else 0.1
    norm = [min(1.0, max(0.0, (v - 0.012) / max(0.01, p92 - 0.012))) for v in rms_list]

    smooth = []
    for i in range(len(norm)):
        prev_v = norm[i - 1] if i > 0 else norm[i]
        next_v = norm[i + 1] if i + 1 < len(norm) else norm[i]
        val = prev_v * 0.22 + norm[i] * 0.56 + next_v * 0.22
        smooth.append(round(val, 3))

    os.makedirs(OUT_DIR, exist_ok=True)
    with open(ENVELOPE_TS, "w", encoding="utf-8") as f:
        f.write(
            "// Per-frame (30fps) normalized speech amplitude envelope [0..1] from official Marcus 1.08x narration\n"
        )
        f.write(f"export const REEL_14_12_ENVELOPE: readonly number[] = {json.dumps(smooth)};\n")
    print(f"Saved audio envelope ({len(smooth)} frames) -> {ENVELOPE_TS}")


def write_timings_ts(lines, total_duration, cues_1x):
    total_frames = math.ceil((total_duration + 0.75) * FPS)

    def mid_frame(idx_a, idx_b):
        return round(((lines[idx_a]["end"] + lines[idx_b]["start"]) / 2.0) * FPS)

    # 5 scenes matching the 5 Falas
    s1_end = mid_frame(0, 1)  # after Fala 1 (idx 0)
    s2_end = mid_frame(1, 2)  # after Fala 2 (idx 1)
    s3_end = mid_frame(3, 4)  # after Fala 3 (idx 2..3)
    s4_end = mid_frame(5, 6)  # after Fala 4 (idx 4..5)

    def cue_rel(key, scene_start, fallback):
        t = cues_1x.get(key)
        if t is None:
            return fallback
        return max(6, round((t / SPEED) * FPS) - scene_start - 2)

    s1_nao_chute = cue_rel("nao_chute", 0, max(20, round(s1_end * 0.65)))
    s2_fechamento = cue_rel("fechamento", s1_end, max(16, round((s2_end - s1_end) * 0.45)))
    s3_cobertura = cue_rel("cobertura", s2_end, max(30, round((lines[3]["start"] * FPS) - s2_end)))
    s3_soma = cue_rel("soma", s2_end, s3_cobertura + 22)
    s4_solucao = max(20, round(lines[5]["start"] * FPS) - s3_end - 3)
    s4_caixa = cue_rel("preencher", s3_end, s4_solucao + 45)

    os.makedirs(OUT_DIR, exist_ok=True)
    lines_json = json.dumps(lines, ensure_ascii=False, indent=2)
    ts = f"""// speedScaled: {SPEED}
import type {{ SafeCaptionLine }} from "../../components/SafeZoneCaptions";

export const REEL_14_12_FPS = {FPS};
export const REEL_14_12_DURATION_FRAMES = {total_frames};

export const REEL_14_12_LINES: SafeCaptionLine[] = {lines_json};

// Scene frame boundaries (exact sync with ElevenLabs Marcus {SPEED}x timestamps)
export const SCENE_14_12_TIMINGS = {{
  s1Start: 0,
  s1End: {s1_end},
  s2Start: {s1_end},
  s2End: {s2_end},
  s3Start: {s2_end},
  s3End: {s3_end},
  s4Start: {s3_end},
  s4End: {s4_end},
  s5Start: {s4_end},
  s5End: {total_frames},
  s1NaoChuteFrame: {s1_nao_chute},
  s2FechamentoFrame: {s2_fechamento},
  s3CoberturaFrame: {s3_cobertura},
  s3SomaFrame: {s3_soma},
  s4SolucaoFrame: {s4_solucao},
  s4CaixaFrame: {s4_caixa},
}} as const;
"""
    with open(TIMINGS_TS, "w", encoding="utf-8") as f:
        f.write(ts)

    print(f"Updated {TIMINGS_TS} (total_frames={total_frames}, duration={total_duration:.2f}s)")
    print(f"Scenes: s1End={s1_end}, s2End={s2_end}, s3End={s3_end}, s4End={s4_end}, s5End={total_frames}")
    print(
        f"Cues: s1NaoChute={s1_nao_chute}, s2Fechamento={s2_fechamento}, "
        f"s3Cobertura={s3_cobertura}, s3Soma={s3_soma}, s4Solucao={s4_solucao}, s4Caixa={s4_caixa}"
    )


def main():
    env = load_env(ENV_PATH)
    api_key = env.get("ELEVENLABS_API_KEY") or os.environ.get("ELEVENLABS_API_KEY", "")
    voice_id = env.get("ELEVENLABS_VOICE_ID") or "y0s2ExEMuum3muUnA6Zd"
    model_id = env.get("ELEVENLABS_MODEL_ID") or "eleven_v4"

    if not api_key:
        print("ERRO: ELEVENLABS_API_KEY vazia em .env na raiz", file=sys.stderr)
        sys.exit(1)

    print(f"Generating Reel 14/12 narration (v2 conversion) | voice={voice_id} | model={model_id}")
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

    os.makedirs(ARCHIVE_DIR, exist_ok=True)
    raw_mp3 = os.path.join(PUBLIC_DIR, "_reel-14-12-raw.mp3")
    archive_1x_mp3 = os.path.join(ARCHIVE_DIR, "narracao-marcus-elevenlabs.mp3")
    archive_fast_mp3 = os.path.join(ARCHIVE_DIR, "narracao-marcus-1.08x.mp3")
    public_mp3 = os.path.join(PUBLIC_DIR, "reel-14-12-narration.mp3")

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
            archive_1x_mp3,
        ],
        capture_output=True,
        check=True,
    )
    os.remove(raw_mp3)

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            archive_1x_mp3,
            "-af",
            f"atempo={SPEED},loudnorm=I=-15:TP=-1.5:LRA=8",
            "-ar",
            "44100",
            "-ac",
            "2",
            "-b:a",
            "192k",
            public_mp3,
        ],
        capture_output=True,
        check=True,
    )

    with open(public_mp3, "rb") as src, open(archive_fast_mp3, "wb") as dst:
        dst.write(src.read())

    dur_1x = probe_duration(archive_1x_mp3)
    dur_fast = probe_duration(public_mp3)
    print(f"Saved narrations: 1.0x={dur_1x:.2f}s | {SPEED}x={dur_fast:.2f}s")

    chars = alignment["characters"]
    starts = alignment["character_start_times_seconds"]
    ends = alignment["character_end_times_seconds"]
    lines, full_lower = align_lines_from_chars(chars, starts, ends)

    cues_1x = {
        "nao_chute": find_phrase_start(full_lower, chars, starts, "não é chute"),
        "fechamento": find_phrase_start(full_lower, chars, starts, "fechamento"),
        "cobertura": find_phrase_start(full_lower, chars, starts, "cobertura"),
        "soma": find_phrase_start(full_lower, chars, starts, "soma"),
        "preencher": find_phrase_start(full_lower, chars, starts, "preencher"),
    }

    total_frames = math.ceil((dur_fast + 0.75) * FPS)
    write_timings_ts(lines, dur_fast, cues_1x)
    extract_audio_envelope(public_mp3, total_frames)


if __name__ == "__main__":
    main()
