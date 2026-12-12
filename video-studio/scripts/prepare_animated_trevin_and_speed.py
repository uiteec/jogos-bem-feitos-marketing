import json
import math
import os
import re
import struct
import subprocess
import wave
from PIL import Image, ImageDraw, ImageFilter

STUDIO = r"E:\git\jogos\jogos-bem-feitos-marketing\video-studio"
PUB = os.path.join(STUDIO, "public")
ARCHIVE_17 = r"E:\git\jogos\jogos-bem-feitos-marketing\gerados\social\2026\12\reels\17-12-estrategia-tendencia-historica"
ORIG_MP3 = os.path.join(ARCHIVE_17, "narracao-marcus-elevenlabs.mp3")
FAST_MP3 = os.path.join(PUB, "reel-17-12-narration.mp3")
SPEED = 1.08

def make_blank_visor():
    src = os.path.join(PUB, "trevin-cutout.png")
    dst = os.path.join(PUB, "trevin-blank-visor.png")
    im = Image.open(src).convert("RGBA")
    w, h = im.size
    px = im.load()

    # Locate exact inner eye blobs (strictly inside visor interior)
    # Left eye sits around x: 165..225, y: 185..245
    # Right eye sits around x: 245..300, y: 170..235
    def find_eye(x0, y0, x1, y1):
        pts = []
        for y in range(y0, y1):
            for x in range(x0, x1):
                r, g, b, a = px[x, y]
                if a > 200 and max(r, g, b) > 75:
                    pts.append((x, y))
        if not pts:
            return None
        xs = [p[0] for p in pts]
        ys = [p[1] for p in pts]
        return (min(xs), min(ys), max(xs), max(ys), sum(xs)/len(xs), sum(ys)/len(ys))

    le = find_eye(165, 185, 232, 250)
    re_ = find_eye(240, 165, 305, 235)
    print(f"Image size: {w}x{h}")
    print(f"Left eye box/center:  {le}")
    print(f"Right eye box/center: {re_}")

    # Sample surrounding dark visor pixel color right between the two eyes
    mid_x = int((le[4] + re_[4]) / 2)
    mid_y = int((le[5] + re_[5]) / 2)
    sr, sg, sb, _ = px[mid_x, mid_y]
    print(f"Visor dark sample at ({mid_x},{mid_y}): rgb({sr},{sg},{sb})")

    # Paint clean feathered dark ovals over both eyes ONLY (preserving visor bevel & top glass reflection!)
    out = im.copy()
    mask = Image.new("L", (w, h), 0)
    mdraw = ImageDraw.Draw(mask)
    for box in (le, re_):
        x0, y0, x1, y1, cx, cy = box
        # Expand slightly to erase the soft outer halo of the static eyes
        pad = 12
        mdraw.ellipse([x0 - pad, y0 - pad, x1 + pad, y1 + pad], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(radius=6))

    fill_layer = Image.new("RGBA", (w, h), (max(4, sr), max(6, sg), max(6, sb), 255))
    out.paste(fill_layer, (0, 0), mask)
    out.save(dst, "PNG")
    print(f"Saved blank visor: {dst}")

    angle_deg = math.degrees(math.atan2(re_[5] - le[5], re_[4] - le[4]))
    print(f"Visor eye line angle: {angle_deg:.2f} deg")
    print(f"Visor center between eyes: ({mid_x}, {mid_y})")


def probe_duration(path):
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path],
        capture_output=True, text=True, check=True
    )
    return float(res.stdout.strip())


def speed_up_and_extract_envelope():
    # Speed up archived original 1.0x narration cleanly by 1.08x (pitch-preserving atempo)
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", ORIG_MP3,
            "-af", f"atempo={SPEED},loudnorm=I=-15:TP=-1.5:LRA=8",
            "-ar", "44100", "-ac", "2", "-b:a", "192k",
            FAST_MP3,
        ],
        capture_output=True, check=True,
    )
    # Also save an archived copy of 1.08x
    fast_archive = os.path.join(ARCHIVE_17, "narracao-marcus-1.08x.mp3")
    with open(FAST_MP3, "rb") as s, open(fast_archive, "wb") as d:
        d.write(s.read())

    dur = probe_duration(FAST_MP3)
    fps = 30
    total_frames = math.ceil((dur + 0.7) * fps)

    # Extract mono 16kHz wav to compute crisp per-frame RMS amplitude envelope
    tmp_wav = os.path.join(STUDIO, "_tmp_env.wav")
    subprocess.run(
        ["ffmpeg", "-y", "-i", FAST_MP3, "-ac", "1", "-ar", "16000", tmp_wav],
        capture_output=True, check=True,
    )
    with wave.open(tmp_wav, "rb") as wf:
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    os.remove(tmp_wav)

    samples = struct.unpack(f"<{len(raw)//2}h", raw)
    spf = sr / fps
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

    # Normalize robustly against 95th percentile so voice fills 0..1 dynamically
    sorted_nz = sorted(v for v in rms_list if v > 0.005)
    p95 = sorted_nz[int(len(sorted_nz) * 0.92)] if sorted_nz else 0.1
    norm = [min(1.0, max(0.0, (v - 0.012) / max(0.01, p95 - 0.012))) for v in rms_list]
    # Light 3-frame smoothing so motion is silky without jitter
    smooth = []
    for i in range(len(norm)):
        prev_v = norm[i - 1] if i > 0 else norm[i]
        next_v = norm[i + 1] if i + 1 < len(norm) else norm[i]
        val = prev_v * 0.22 + norm[i] * 0.56 + next_v * 0.22
        smooth.append(round(val, 3))

    env_ts = os.path.join(STUDIO, "src", "reels", "Reel1712", "audioEnvelope.ts")
    with open(env_ts, "w", encoding="utf-8") as f:
        f.write("// Per-frame (30fps) normalized speech amplitude envelope [0..1] from official Marcus 1.08x narration\n")
        f.write(f"export const REEL_17_12_ENVELOPE: readonly number[] = {json.dumps(smooth)};\n")
    print(f"Saved audio envelope ({len(smooth)} frames, dur={dur:.2f}s) -> {env_ts}")

    # Scale timings.ts cleanly from original 1.0x timestamps -> 1.08x
    timings_path = os.path.join(STUDIO, "src", "reels", "Reel1712", "timings.ts")
    text = open(timings_path, "r", encoding="utf-8").read()
    m = re.search(r"export const REEL_17_12_LINES: CaptionLine\[\] = (\[[\s\S]*?\]);", text)
    lines = json.loads(m.group(1))
    # Only scale if not already scaled (original total was ~49.12s -> 1497 frames; 1.08x is ~45.5s)
    if "speedScaled: 1.08" not in text:
        for l in lines:
            l["start"] = round(l["start"] / SPEED, 3)
            l["end"] = round(l["end"] / SPEED, 3)

    def mid_frame(idx_a, idx_b):
        return round(((lines[idx_a]["end"] + lines[idx_b]["start"]) / 2.0) * fps)

    s1_end = mid_frame(2, 3)
    s2_end = mid_frame(7, 8)
    s3_end = mid_frame(10, 11)
    s4_end = mid_frame(12, 13)
    s5_end = mid_frame(14, 15)

    s1_atrasadas = max(10, round(lines[1]["start"] * fps) - 3)
    s1_palpite = max(20, round(lines[2]["start"] * fps) - 3)
    s2_quentes = max(10, round(lines[4]["start"] * fps) - s1_end - 2)
    s2_neutras = max(s2_quentes + 10, round(lines[5]["start"] * fps) - s1_end - 2)
    s2_atrasadas = max(s2_neutras + 10, round(lines[6]["start"] * fps) - s1_end - 2)
    s2_frias = max(s2_atrasadas + 10, round(lines[7]["start"] * fps) - s1_end - 2)
    s3_misturado = max(20, round(lines[10]["start"] * fps) - s2_end - 3)
    s4_score = max(20, round(lines[12]["start"] * fps) - s3_end - 3)
    s5_criterio = max(20, round(lines[14]["start"] * fps) - s4_end - 3)

    ts = f"""// speedScaled: 1.08
export interface CaptionLine {{
  id: number;
  scene: string;
  caption: string;
  start: number;
  end: number;
  highlightWords?: string[];
}}

export const REEL_17_12_FPS = {fps};
export const REEL_17_12_DURATION_FRAMES = {total_frames};

export const REEL_17_12_LINES: CaptionLine[] = {json.dumps(lines, ensure_ascii=False, indent=2)};

// Scene frame boundaries (exact sync with ElevenLabs Marcus 1.08x timestamps)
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
    with open(timings_path, "w", encoding="utf-8") as f:
        f.write(ts)
    print(f"Updated timings.ts for 1.08x -> total_frames={total_frames}, s1End={s1_end}, s2End={s2_end}, s3End={s3_end}, s4End={s4_end}, s5End={s5_end}")

if __name__ == "__main__":
    make_blank_visor()
    speed_up_and_extract_envelope()
