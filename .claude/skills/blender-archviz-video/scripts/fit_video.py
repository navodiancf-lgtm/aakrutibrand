#!/usr/bin/env python3
"""Make an MP4 that fits under a size in MB, from a video or a numbered PNG sequence. Never overwrites the source.

Two-pass H.264, playable on phones, WhatsApp, Instagram and the web. Lowers the frame size only when the bitrate
would otherwise be too thin for clean edges, and says so.
Usage: python3 fit_video.py IN.mp4 OUT.mp4 --max-mb 16 [--no-audio] [--keep-size]
       python3 fit_video.py "frames/f_%04d.png" OUT.mp4 --max-mb 8 --fps 24 [--start 1]
"""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path

HEIGHTS = (2160, 1440, 1080, 720, 540, 360)  # of the short side
BITS_PER_PIXEL = 0.045  # below this, thin architectural lines start to break up


def run(*cmd):
    p = subprocess.run(cmd, capture_output=True, text=True, errors="replace")
    if p.returncode:
        raise SystemExit(f"{cmd[0]} failed: {p.stderr.strip()[-600:]}")
    return p.stdout


def probe(args):
    d = json.loads(run("ffprobe", "-v", "error", *args, "-count_packets", "-show_streams", "-show_format", "-of", "json"))
    v = next(s for s in d["streams"] if s["codec_type"] == "video")
    num, den = map(int, v["avg_frame_rate"].split("/"))
    seconds = float(d["format"].get("duration") or int(v["nb_read_packets"]) * den / num)
    return v["width"], v["height"], num / den, seconds, any(s["codec_type"] == "audio" for s in d["streams"])


def main():
    p = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    p.add_argument("source")
    p.add_argument("output", type=Path)
    p.add_argument("--max-mb", type=float, required=True, help="1 MB = 1,000,000 bytes")
    p.add_argument("--fps", type=int, default=24, help="for a PNG sequence")
    p.add_argument("--start", type=int, default=1, help="first number of a PNG sequence")
    p.add_argument("--no-audio", action="store_true")
    p.add_argument("--keep-size", action="store_true", help="never lower the frame size")
    a = p.parse_args()
    if a.max_mb <= 0 or a.output.suffix.lower() != ".mp4":
        p.error("give a positive --max-mb and an .mp4 output")
    if a.output.exists():
        p.error(f"{a.output} already exists")
    source = ["-framerate", str(a.fps), "-start_number", str(a.start), "-i", a.source] if "%" in a.source else ["-i", a.source]
    w, h, fps, seconds, sound = probe(source)
    sound = sound and not a.no_audio
    audio = 128_000 if sound else 0
    short, size = min(w, h), min(w, h)
    limit = a.max_mb * 1e6
    video = limit * 8 * 0.97 / seconds - audio
    if video < 50_000:
        raise SystemExit(f"{a.max_mb} MB is too small for {seconds:.0f} s. Allow more MB or cut the film shorter.")
    if not a.keep_size:
        fits = [s for s in (short, *(x for x in HEIGHTS if x < short))
                if video >= BITS_PER_PIXEL * w * h * (s / short) ** 2 * fps]
        size = fits[0] if fits else min(short, HEIGHTS[-1])
    video = min(video, 0.25 * w * h * (size / short) ** 2 * fps)  # more bits than this change nothing visible
    scale = f"scale={'-2:' + str(size // 2 * 2) if h <= w else str(size // 2 * 2) + ':-2'}:flags=lanczos,format=yuv420p"
    a.output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for attempt in range(3):
            base = ["ffmpeg", "-v", "error", "-y", *source, "-map", "0:v:0", "-vf", scale, "-c:v", "libx264", "-preset", "slow",
                    "-b:v", str(int(video)), "-passlogfile", f"{tmp}/pass"]
            tail = ["-map", "0:a:0", "-c:a", "aac", "-b:a", str(audio)] if sound else ["-an"]
            run(*base, "-pass", "1", "-an", "-f", "null", "-")
            run(*base, "-pass", "2", *tail, "-movflags", "+faststart", str(a.output))
            made = a.output.stat().st_size
            if made <= limit:
                break
            video *= limit / made * 0.96
        else:
            raise SystemExit(f"still {made / 1e6:.2f} MB after three tries: allow more MB")
    ow, oh, *_ = probe(["-i", str(a.output)])
    print(json.dumps({"output": str(a.output), "mb": round(made / 1e6, 2), "limit_mb": a.max_mb, "seconds": round(seconds, 2),
                      "size": [ow, oh], "source_size": [w, h], "smaller_frame": size < short, "audio": sound}))


if __name__ == "__main__":
    main()
