#!/usr/bin/env python3
"""Break a reference video into shots: facts, cut times, one strip of frames per shot, light and sound levels.

Needs ffmpeg and ffprobe, nothing else. Writes OUT/report.json and OUT/shot_NN.jpg. Each strip reads left to
right from the start to the end of the shot. Use a new OUT folder for each video.
Usage: python3 analyze_video.py VIDEO OUT [--threshold 0.3] [--frames 5] [--start SEC] [--end SEC]
"""
import argparse
import json
import re
import subprocess
from pathlib import Path


def run(*cmd):
    p = subprocess.run(cmd, capture_output=True, text=True, errors="replace")
    if p.returncode:
        raise SystemExit(f"{cmd[0]} failed: {p.stderr.strip()[-600:]}")
    return p


def facts(video):
    d = json.loads(run("ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", video).stdout)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), None)
    if not v:
        raise SystemExit("no video stream in this file")
    num, den = map(int, v["avg_frame_rate"].split("/"))
    w, h = v["width"], v["height"]
    turn = next((s["rotation"] for s in v.get("side_data_list", []) if "rotation" in s), 0)
    if abs(int(turn)) % 180 == 90:
        w, h = h, w
    return {"seconds": round(float(d["format"]["duration"]), 2), "size": [w, h], "fps": round(num / den, 3) if den else None,
            "codec": v["codec_name"], "mb": round(int(d["format"]["size"]) / 1e6, 2),
            "audio": any(s["codec_type"] == "audio" for s in d["streams"])}


def measure(video, threshold):
    """One decode: scene-change scores for the cuts, plus brightness and saturation over time."""
    out = run("ffmpeg", "-hide_banner", "-nostats", "-i", video, "-an", "-vf",
              "scale=320:-2,signalstats,select='gte(scene,0)',metadata=print:file=-", "-f", "null", "-").stdout
    cuts, light, t = [], [], 0.0
    for line in out.splitlines():
        if m := re.search(r"pts_time:([\d.]+)", line):
            t = float(m[1])
            light.append([t, 0.0, 0.0])
        elif m := re.search(r"signalstats\.YAVG=([\d.]+)", line):
            light[-1][1] = float(m[1])
        elif m := re.search(r"signalstats\.SATAVG=([\d.]+)", line):
            light[-1][2] = float(m[1])
        elif (m := re.search(r"scene_score=([\d.]+)", line)) and float(m[1]) > threshold:
            if not cuts or t - cuts[-1] > 0.2:  # a flash is not two cuts
                cuts.append(t)
    return cuts, light


def strip(video, start, end, count, path, fps):
    """Frames from just inside the shot, so a neighbouring shot never leaks in."""
    pad = min(1.5 / (fps or 25), (end - start) / 4)
    first, last = start + pad, end - pad
    times = [first + (last - first) * i / max(1, count - 1) for i in range(count)]
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for t in times:
        cmd += ["-ss", f"{t:.3f}", "-i", video]
    small = "".join(f"[{i}:v]trim=end_frame=1,scale=480:-2,setsar=1[f{i}];" for i in range(count))
    joined = "".join(f"[f{i}]" for i in range(count))
    graph = small + (f"{joined}hstack=inputs={count}[out]" if count > 1 else "[f0]null[out]")
    run(*cmd, "-filter_complex", graph, "-map", "[out]", "-frames:v", "1", "-q:v", "3", str(path))
    return [round(t, 2) for t in times]


def loudness(video):
    err = run("ffmpeg", "-hide_banner", "-nostats", "-i", video, "-vn", "-af", "volumedetect", "-f", "null", "-").stderr
    m = re.search(r"mean_volume: (-?[\d.]+|-inf) dB", err)
    return m[1] + " dB" if m else None


def main():
    p = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    p.add_argument("video")
    p.add_argument("out", type=Path)
    p.add_argument("--threshold", type=float, default=0.3, help="lower finds more cuts (0.15 for similar shots)")
    p.add_argument("--frames", type=int, default=5, help="frames per strip, 1-8")
    p.add_argument("--start", type=float, default=0.0, help="look only at this part, for a closer second pass")
    p.add_argument("--end", type=float)
    a = p.parse_args()
    if not 1 <= a.frames <= 8:
        p.error("--frames must be 1-8")
    if a.out.exists() and any(a.out.iterdir()):
        p.error(f"{a.out} is not empty: use a new folder for each run")
    video = str(Path(a.video).resolve(strict=True))
    info = facts(video)
    end = min(a.end or info["seconds"], info["seconds"])
    if not 0 <= a.start < end:
        p.error("--start must come before the end")
    cuts, light = measure(video, a.threshold)
    edges = [a.start, *[c for c in cuts if a.start + 0.1 < c < end - 0.1], end]
    a.out.mkdir(parents=True, exist_ok=True)
    shots = []
    for n, (s, e) in enumerate(zip(edges, edges[1:]), 1):
        name = f"shot_{n:02d}.jpg"
        times = strip(video, s, e, a.frames, a.out / name, info["fps"])
        rows = [r for r in light if s <= r[0] < e] or [[0, 0, 0]]
        shots.append({"shot": n, "start": round(s, 2), "end": round(e, 2), "seconds": round(e - s, 2), "strip": name,
                      "frame_times": times, "brightness_0_255": round(sum(r[1] for r in rows) / len(rows)),
                      "saturation": round(sum(r[2] for r in rows) / len(rows))})
    report = {"video": Path(video).name, **info, "mean_volume": loudness(video) if info["audio"] else None,
              "average_shot_seconds": round((end - a.start) / len(shots), 2), "shots": shots}
    (a.out / "report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=1))


if __name__ == "__main__":
    main()
