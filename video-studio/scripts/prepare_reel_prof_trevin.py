import json
import math
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
REPO_ROOT = ROOT.parent
SRC_DIR = (
    REPO_ROOT
    / "planejamento"
    / "social"
    / "2026"
    / "12"
    / "reels"
    / "17-12-conversa-professor-trevin"
)
PUB_DIR = ROOT / "public" / "prof-trevin"
OUT_TS = ROOT / "src" / "reels" / "ReelProfTrevin" / "timings.ts"
TRANSCRIPTS_DIR = pathlib.Path(r"C:\Users\usertqi\ffmpeg-mcp-output\transcripts")

FPS = 24
END_CARD_FRAMES = 54  # 2.25s clean brand CTA end card
END_CARD_OVERLAP = 8  # 0.33s smooth fade into end card

# Exact editorial cuts verified frame-by-frame
CLIPS = [
    {
        "id": "part1",
        "src": "parte1.mp4",
        "transcript": "parte1_20261216_004403_b4afa4.json",
        "start": 0.00,
        "end": 7.20,
        "punchZoom": None,
        "speakerMap": [
            (0.0, 10.0, "professor"),
        ],
    },
    {
        "id": "part2",
        "src": "parte2.mp4",
        "transcript": "parte2_20261216_004433_574453.json",
        "start": 0.00,
        "end": 9.18,  # cuts right before Trevin fades out at 9.4s
        "punchZoom": None,
        "speakerMap": [
            (0.0, 10.0, "trevin"),
        ],
    },
    {
        "id": "part3",
        "src": "parte3.mp4",
        "transcript": "parte3_20261216_004827_388558.json",
        "start": 0.00,
        "end": 9.20,  # keeps Maldivas laugh, cuts before camera pushes professor off-frame
        "punchZoom": {"from": 6.60, "to": 9.15, "scale": 1.055},
        "speakerMap": [
            (0.0, 4.2, "professor"),
            (4.2, 10.0, "trevin"),
        ],
    },
    {
        "id": "part4",
        "src": "parte4.mp4",
        "transcript": "parte4_20261216_004834_3a43b6.json",
        "start": 0.00,
        "end": 9.90,
        "punchZoom": None,
        "speakerMap": [
            (0.0, 3.5, "professor"),
            (3.5, 10.0, "trevin"),
        ],
    },
    {
        "id": "part5a",
        "src": "parte5-A.mp4",
        "transcript": "parte5-A_20261216_005011_0eafa2.json",
        "start": 0.30,  # trims initial dead air
        "end": 9.48,
        "punchZoom": None,
        "speakerMap": [
            (0.0, 5.8, "trevin"),
            (5.8, 10.0, "professor"),
        ],
    },
    {
        "id": "part5b",
        "src": "parte5-B.mp4",
        "transcript": "parte5-B_20261216_005016_25c434.json",
        "start": 0.00,
        "end": 4.55,  # cuts 5.45s of trailing dead air while keeping professor's smile
        "punchZoom": {"from": 2.35, "to": 4.45, "scale": 1.05},
        "speakerMap": [
            (0.0, 10.0, "trevin"),
        ],
    },
    {
        "id": "part6",
        "src": "parte6.mp4",
        "transcript": "parte6_20261216_005114_809787.json",
        "start": 0.00,
        "end": 9.85,
        "punchZoom": {"from": 6.85, "to": 9.80, "scale": 1.045},
        "speakerMap": [
            (0.0, 3.2, "professor"),
            (3.2, 6.82, "trevin"),
            (6.82, 10.0, "professor"),
        ],
    },
]

HIGHLIGHT_WORDS = {
    "trevin",
    "loteria",
    "milhares",
    "resultados",
    "estatísticos",
    "estratégias",
    "próximo",
    "sorteio",
    "maldivas",
    "espertinho",
    "frequências",
    "atrasadas",
    "filtros",
    "matemáticos",
    "bolões",
    "matemática",
    "comigo",
    "emprego",
    "relaxa",
    "jogos",
    "bem",
    "feitos",
    "link",
    "bio",
}


def probe_duration(path: pathlib.Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def clean_word(w: str) -> str:
    w = w.strip()
    w = w.replace("Trevim", "Trevin").replace("trevim", "Trevin")
    return w


def build_chunks_for_clip(words, speaker_map, clip_start_trim, clip_end_trim, global_offset):
    # Merge Whisper split tokens like "lembre" + "-se!" and fix "os jogos bem feitos." -> "o Jogos Bem Feitos."
    merged = []
    for raw in words:
        w = clean_word(raw["word"])
        s = float(raw["start"])
        e = float(raw["end"])
        if e < clip_start_trim or s > clip_end_trim:
            continue
        if w.startswith("-") and merged:
            merged[-1]["word"] += w
            merged[-1]["end"] = e
            continue
        merged.append({"word": w, "start": s, "end": e})

    # Fix brand name phrase "Acesse os jogos bem feitos." -> "Acesse o Jogos Bem Feitos."
    for i in range(len(merged) - 3):
        seq = [m["word"].lower().rstrip(".,!?") for m in merged[i : i + 4]]
        if seq == ["os", "jogos", "bem", "feitos"]:
            merged[i]["word"] = "o"
            merged[i + 1]["word"] = "Jogos"
            merged[i + 2]["word"] = "Bem"
            punct = "." if merged[i + 3]["word"].endswith(".") else ""
            merged[i + 3]["word"] = "Feitos" + punct

    def get_speaker(t_orig: float) -> str:
        for t0, t1, spk in speaker_map:
            if t0 <= t_orig <= t1:
                return spk
        return speaker_map[-1][2]

    # Group words into crisp readable chunks (max ~26 chars, never cross speaker or sentence boundary / >0.45s gap)
    chunks = []
    cur_words = []
    cur_spk = None
    cur_len = 0

    def flush():
        nonlocal cur_words, cur_spk, cur_len
        if not cur_words:
            return
        chunks.append(
            {
                "speaker": cur_spk,
                "start": round(global_offset + max(0.0, cur_words[0]["start"] - clip_start_trim), 3),
                "end": round(global_offset + max(0.0, cur_words[-1]["end"] - clip_start_trim), 3),
                "words": [
                    {
                        "text": w["word"],
                        "start": round(global_offset + max(0.0, w["start"] - clip_start_trim), 3),
                        "end": round(global_offset + max(0.0, w["end"] - clip_start_trim), 3),
                        "highlight": w["word"].lower().strip(".,!?") in HIGHLIGHT_WORDS,
                    }
                    for w in cur_words
                ],
            }
        )
        cur_words = []
        cur_spk = None
        cur_len = 0

    for w in merged:
        spk = get_speaker((w["start"] + w["end"]) / 2.0)
        prev = cur_words[-1] if cur_words else None
        gap = (w["start"] - prev["end"]) if prev else 0.0
        prev_ended_sentence = bool(prev and prev["word"][-1] in ".!?")
        prev_comma = bool(prev and prev["word"][-1] == "," and cur_len >= 16)

        if cur_words and (
            spk != cur_spk
            or prev_ended_sentence
            or prev_comma
            or gap > 0.45
            or (cur_len + len(w["word"]) + 1 > 27)
        ):
            flush()

        cur_spk = spk
        cur_words.append(w)
        cur_len += (1 if cur_len > 0 else 0) + len(w["word"])

    flush()
    return chunks


def main():
    PUB_DIR.mkdir(parents=True, exist_ok=True)
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)

    timeline_clips = []
    all_chunks = []
    cursor_frames = 0

    for c in CLIPS:
        src_path = SRC_DIR / c["src"]
        out_path = PUB_DIR / f"{c['id']}.mp4"
        dur_target = round(c["end"] - c["start"], 3)
        fade_out_start = max(0.0, dur_target - 0.03)

        # Clean upscale to 1080x1920 @ 24fps (cover crop + subtle sharpen) + broadcast loudness normalization
        vf = (
            "scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,"
            "crop=1080:1920,"
            "unsharp=3:3:0.35:3:3:0.0,"
            "eq=contrast=1.03:saturation=1.04"
        )
        af = (
            "highpass=f=75,"
            "loudnorm=I=-15:TP=-1.5:LRA=8,"
            f"afade=t=in:st=0:d=0.025,afade=t=out:st={fade_out_start:.3f}:d=0.03"
        )

        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-ss",
                f"{c['start']:.3f}",
                "-t",
                f"{dur_target:.3f}",
                "-i",
                str(src_path),
                "-vf",
                vf,
                "-r",
                str(FPS),
                "-c:v",
                "libx264",
                "-preset",
                "medium",
                "-crf",
                "16",
                "-pix_fmt",
                "yuv420p",
                "-af",
                af,
                "-ar",
                "48000",
                "-ac",
                "2",
                "-c:a",
                "aac",
                "-b:a",
                "192k",
                "-movflags",
                "+faststart",
                str(out_path),
            ],
            capture_output=True,
            check=True,
        )

        real_dur = probe_duration(out_path)
        clip_frames = round(real_dur * FPS)
        global_offset_sec = cursor_frames / FPS

        transcript_data = json.loads(
            (TRANSCRIPTS_DIR / c["transcript"]).read_text(encoding="utf-8")
        )
        chunks = build_chunks_for_clip(
            transcript_data["words"],
            c["speakerMap"],
            c["start"],
            c["end"],
            global_offset_sec,
        )
        all_chunks.extend(chunks)

        punch = None
        if c["punchZoom"]:
            pz = c["punchZoom"]
            punch = {
                "fromFrame": max(0, round((pz["from"] - c["start"]) * FPS)),
                "toFrame": min(clip_frames, round((pz["to"] - c["start"]) * FPS)),
                "scale": pz["scale"],
            }

        timeline_clips.append(
            {
                "id": c["id"],
                "file": f"prof-trevin/{c['id']}.mp4",
                "fromFrame": cursor_frames,
                "durationInFrames": clip_frames,
                "punchZoom": punch,
            }
        )
        print(
            f"Prepared {c['id']:6s} | trim=[{c['start']:.2f}..{c['end']:.2f}] "
            f"| real={real_dur:.2f}s ({clip_frames}f) | globalStart={cursor_frames}f | chunks={len(chunks)}"
        )
        cursor_frames += clip_frames

    end_card_from = cursor_frames - END_CARD_OVERLAP
    total_frames = end_card_from + END_CARD_FRAMES

    # Assign sequential IDs to caption chunks
    for idx, ch in enumerate(all_chunks, start=1):
        ch["id"] = idx

    ts = f"""export type Speaker = "professor" | "trevin";

export interface WordToken {{
  text: string;
  start: number;
  end: number;
  highlight?: boolean;
}}

export interface DialogueCaption {{
  id: number;
  speaker: Speaker;
  start: number;
  end: number;
  words: WordToken[];
}}

export interface TimelineClip {{
  id: string;
  file: string;
  fromFrame: number;
  durationInFrames: number;
  punchZoom: {{ fromFrame: number; toFrame: number; scale: number }} | null;
}}

export const PROF_TREVIN_FPS = {FPS};
export const PROF_TREVIN_END_CARD_FROM = {end_card_from};
export const PROF_TREVIN_END_CARD_DURATION = {END_CARD_FRAMES};
export const PROF_TREVIN_DURATION_FRAMES = {total_frames};

export const PROF_TREVIN_CLIPS: TimelineClip[] = {json.dumps(timeline_clips, ensure_ascii=False, indent=2)};

export const PROF_TREVIN_CAPTIONS: DialogueCaption[] = {json.dumps(all_chunks, ensure_ascii=False, indent=2)};
"""
    OUT_TS.write_text(ts, encoding="utf-8")
    print(
        f"\nWrote {OUT_TS}\nTotal duration: {total_frames / FPS:.2f}s ({total_frames} frames @ {FPS}fps) | {len(all_chunks)} caption chunks"
    )


if __name__ == "__main__":
    main()
