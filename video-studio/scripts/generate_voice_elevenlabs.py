import base64
import json
import math
import os
import re
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO_ROOT = os.path.dirname(ROOT)
ENV_PATH = os.path.join(REPO_ROOT, ".env")
PUBLIC_DIR = os.path.join(ROOT, "public")
TIMINGS_TS = os.path.join(ROOT, "src", "reels", "Reel1212", "timings.ts")

LINES_SPEC = [
    {
        "id": 1,
        "scene": "hook",
        "caption": "Se você gera vários jogos e deixa tudo no aleatório, pode estar cometendo um erro.",
        "highlightWords": ["aleatório", "erro"],
    },
    {
        "id": 2,
        "scene": "hook_punch",
        "caption": "Porque aleatório não significa variedade.",
        "highlightWords": ["não", "variedade"],
    },
    {
        "id": 3,
        "scene": "problem_random",
        "caption": "Você pode gerar 10, 20, 30 jogos e acabar repetindo características muito parecidas entre eles.",
        "highlightWords": ["10,", "20,", "30", "repetindo", "parecidas"],
    },
    {
        "id": 4,
        "scene": "turn_trevin",
        "caption": "É por isso que eu não trabalho de um jeito só.",
        "highlightWords": ["não", "jeito", "só"],
    },
    {
        "id": 5,
        "scene": "five_strategies",
        "caption": "Eu tenho cinco estratégias diferentes para montar seus jogos.",
        "highlightWords": ["cinco", "estratégias"],
    },
    {
        "id": 6,
        "scene": "strat_1",
        "caption": "Posso buscar equilíbrio estatístico,",
        "highlightWords": ["equilíbrio", "estatístico"],
    },
    {
        "id": 7,
        "scene": "strat_2",
        "caption": "controlar a repetição de números do último concurso,",
        "highlightWords": ["repetição", "último", "concurso"],
    },
    {
        "id": 8,
        "scene": "strat_3",
        "caption": "analisar tendências recentes",
        "highlightWords": ["tendências", "recentes"],
    },
    {
        "id": 9,
        "scene": "strat_4",
        "caption": "ou até procurar padrões semelhantes aos que já apareceram em sorteios anteriores.",
        "highlightWords": ["padrões", "semelhantes"],
    },
    {
        "id": 10,
        "scene": "compare",
        "caption": "Cada estratégia olha para os números de um jeito diferente.",
        "highlightWords": ["jeito", "diferente"],
    },
    {
        "id": 11,
        "scene": "batch_logic",
        "caption": "Porque se você vai fazer vários jogos, faz muito mais sentido dar uma lógica ao conjunto do que simplesmente jogar números aleatórios.",
        "highlightWords": ["lógica", "conjunto"],
    },
    {
        "id": 12,
        "scene": "cta",
        "caption": "Eu sou o Trevin. Me segue pra mais dicas.",
        "highlightWords": ["Trevin", "segue"],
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


def resolve_voice_id(api_key, configured_id):
    if configured_id:
        return configured_id, "configured"

    # 1. Check user's voices
    data = api_request("https://api.elevenlabs.io/v1/voices", api_key)
    voices = data.get("voices", [])
    for v in voices:
        name = (v.get("name") or "").lower()
        if "marcus" in name and ("bright" in name or "upbeat" in name or "clear" in name):
            return v["voice_id"], v["name"]
    for v in voices:
        name = (v.get("name") or "").lower()
        if "marcus" in name:
            return v["voice_id"], v["name"]

    # 2. Search shared voice library
    q = urllib.parse.urlencode({"search": "Marcus - Bright, Upbeat and Clear", "page_size": 10})
    try:
        shared = api_request(f"https://api.elevenlabs.io/v1/shared-voices?{q}", api_key)
        for v in shared.get("voices", []):
            name = (v.get("name") or "").lower()
            if "marcus" in name:
                return v["voice_id"], f"{v['name']} (shared)"
    except Exception:
        pass

    available = [f"{v.get('name')} ({v.get('voice_id')})" for v in voices[:15]]
    raise RuntimeError(
        "Nao encontrei a voz 'Marcus' na sua conta ElevenLabs. "
        "Defina ELEVENLABS_VOICE_ID no .env da raiz. "
        f"Vozes encontradas: {', '.join(available)}"
    )


def resolve_model_id(api_key, preferred):
    try:
        models = api_request("https://api.elevenlabs.io/v1/models", api_key)
        ids = [m.get("model_id") for m in models if m.get("model_id")]
        if preferred in ids:
            return preferred
        for mid in ids:
            if "v4" in mid.lower():
                return mid
        for mid in ids:
            if "v3" in mid.lower():
                return mid
        if "eleven_multilingual_v2" in ids:
            return "eleven_multilingual_v2"
        if ids:
            return ids[0]
    except Exception:
        pass
    return preferred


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
    # Keep natural paragraph breaks matching 12-12-audio-fala.md (Falas 6-9 form one sentence)
    parts = [
        LINES_SPEC[0]["caption"],
        LINES_SPEC[1]["caption"],
        LINES_SPEC[2]["caption"],
        LINES_SPEC[3]["caption"],
        LINES_SPEC[4]["caption"],
        f"{LINES_SPEC[5]['caption']} {LINES_SPEC[6]['caption']} {LINES_SPEC[7]['caption']} {LINES_SPEC[8]['caption']}",
        LINES_SPEC[9]["caption"],
        LINES_SPEC[10]["caption"],
        LINES_SPEC[11]["caption"],
    ]
    return "\n\n".join(parts)


def norm_char(c):
    return c.lower()


def align_lines_from_chars(chars, starts, ends):
    # Reconstruct full aligned string
    full_str = "".join(chars)
    full_lower = full_str.lower()

    results = []
    search_pos = 0
    for item in LINES_SPEC:
        target = item["caption"]
        # Try exact substring match first
        idx = full_lower.find(target.lower(), search_pos)
        if idx == -1:
            # Fallback: match first 16 non-punctuation chars
            prefix = re.sub(r"[^\w\s]", "", target.lower())[:16].strip()
            idx = full_lower.find(prefix, search_pos)
        if idx == -1:
            raise RuntimeError(f"Could not align line {item['id']}: {target}")

        end_idx = min(len(chars) - 1, idx + len(target) - 1)
        # Advance start to first non-whitespace char
        s_i = idx
        while s_i < end_idx and chars[s_i].isspace():
            s_i += 1
        e_i = end_idx
        while e_i > s_i and chars[e_i].isspace():
            e_i -= 1

        line_start = starts[s_i]
        line_end = ends[e_i]
        results.append({
            **item,
            "start": round(line_start, 3),
            "end": round(line_end, 3),
        })
        search_pos = max(search_pos, e_i + 1)

    return results


def write_timings_ts(lines, total_duration):
    fps = 30
    total_frames = math.ceil((total_duration + 0.6) * fps)

    def mid_frame(line_a_idx, line_b_idx):
        # Cut right in the middle of the natural pause between two lines
        mid_s = (lines[line_a_idx]["end"] + lines[line_b_idx]["start"]) / 2.0
        return round(mid_s * fps)

    s1_end = mid_frame(1, 2)   # after Line 2 ("Porque aleatório não significa variedade.")
    s2_end = mid_frame(2, 3)   # after Line 3 ("10, 20, 30 jogos...")
    s3_end = mid_frame(4, 5)   # after Line 5 ("cinco estratégias...")
    s4_end = mid_frame(8, 9)   # after Line 9 ("...sorteios anteriores.")
    s5_end = mid_frame(9, 10)  # after Line 10 ("...jeito diferente.")
    s6_end = mid_frame(10, 11) # after Line 11 ("...números aleatórios.")

    # Internal scene cues (exact frames relative to their own scene start!)
    s1_punch_frame = max(30, round(lines[1]["start"] * fps) - 4)
    s3_list_frame = max(20, round(lines[4]["start"] * fps) - s2_end - 4)
    s4_cuts = [
        0,
        max(15, round(((lines[5]["end"] + lines[6]["start"]) / 2.0) * fps) - s3_end),
        max(30, round(((lines[6]["end"] + lines[7]["start"]) / 2.0) * fps) - s3_end),
        max(45, round(((lines[7]["end"] + lines[8]["start"]) / 2.0) * fps) - s3_end),
    ]

    lines_json = json.dumps(lines, ensure_ascii=False, indent=2)
    ts = f"""export interface CaptionLine {{
  id: number;
  scene: string;
  caption: string;
  start: number;
  end: number;
  highlightWords?: string[];
}}

export const REEL_12_12_FPS = {fps};
export const REEL_12_12_DURATION_FRAMES = {total_frames};

export const REEL_12_12_LINES: CaptionLine[] = {lines_json};

// Scene frame boundaries (exact sync with ElevenLabs Marcus timestamps)
export const SCENE_TIMINGS = {{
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
  s6End: {s6_end},
  s7Start: {s6_end},
  s7End: {total_frames},
  s1PunchFrame: {s1_punch_frame},
  s3ListFrame: {s3_list_frame},
  s4Cuts: {json.dumps(s4_cuts)} as readonly [number, number, number, number],
}} as const;
"""
    with open(TIMINGS_TS, "w", encoding="utf-8") as f:
        f.write(ts)
    print(f"Updated {TIMINGS_TS} (total_frames={total_frames}, duration={total_duration:.2f}s)")
    print(f"Scene boundaries: s1End={s1_end}, s2End={s2_end}, s3End={s3_end}, s4End={s4_end}, s5End={s5_end}, s6End={s6_end}")
    print(f"Internal cues: s1Punch={s1_punch_frame}, s3List={s3_list_frame}, s4Cuts={s4_cuts}")


def main():
    env = load_env(ENV_PATH)
    api_key = env.get("ELEVENLABS_API_KEY") or os.environ.get("ELEVENLABS_API_KEY", "")
    if not api_key:
        print("ERRO: ELEVENLABS_API_KEY vazia em .env na raiz do projeto", file=sys.stderr)
        sys.exit(1)

    if "--list-voices" in sys.argv:
        data = api_request("https://api.elevenlabs.io/v1/voices", api_key)
        for v in data.get("voices", []):
            lbl = v.get("labels") or {}
            print(
                f"{v['voice_id']} | {v.get('category','')} | {v.get('name','')} | "
                f"{lbl.get('gender','')} | {lbl.get('age','')} | {lbl.get('description','')}"
            )
        return

    voice_id, voice_name = resolve_voice_id(api_key, env.get("ELEVENLABS_VOICE_ID", ""))
    model_id = resolve_model_id(api_key, env.get("ELEVENLABS_MODEL_ID") or "eleven_v4")
    print(f"Using ElevenLabs voice: {voice_name} ({voice_id}) | model: {model_id}")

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

    raw_mp3 = os.path.join(PUBLIC_DIR, "reel-12-12-narration-raw.mp3")
    final_mp3 = os.path.join(PUBLIC_DIR, "reel-12-12-narration.mp3")
    with open(raw_mp3, "wb") as f:
        f.write(base64.b64decode(audio_b64))

    # Gentle loudness normalization while preserving exact timeline (no silence trimming!)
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

    # Also save a copy in the generated reel folder for archival
    archive_dir = r"E:\git\jogos\jogos-bem-feitos-marketing\gerados\social\2026\12\reels\12-12-gerador-ia-teaser"
    os.makedirs(archive_dir, exist_ok=True)
    archive_mp3 = os.path.join(archive_dir, "narracao-marcus-elevenlabs.mp3")
    with open(final_mp3, "rb") as src, open(archive_mp3, "wb") as dst:
        dst.write(src.read())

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
