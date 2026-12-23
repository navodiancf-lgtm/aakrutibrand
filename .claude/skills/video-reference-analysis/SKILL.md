---
name: video-reference-analysis
description: Analyse a client's reference video, above all 3D, architecture or real estate walkthroughs. Use when someone shares a video and asks what is in it, how it was made, or to make something like it. Gives a shot list, camera moves, light, materials, edit rhythm and a plan to recreate it in Blender.
---

# Analyse a reference video

The result is a breakdown the team can quote and build from: what happens in each shot, how it was probably made, and what to take for the client's own film.

## 1. Get the file

Work from a video file (MP4, MOV, WebM). An Instagram, YouTube or Behance link is usually not readable from a cloud session: ask for the file, or for a screen recording. Keep client videos and extracted frames outside the repository and never commit them.

## 2. Measure

```bash
python3 .claude/skills/video-reference-analysis/scripts/analyze_video.py VIDEO /tmp/ref-NAME
```

This writes `report.json` (length, size, fps, cuts, brightness, saturation, volume) and one `shot_NN.jpg` strip per shot, read left to right from start to end. It needs ffmpeg only.

- Open **every** strip. A shot you did not look at is not analysed.
- The cut finder sees hard cuts. A dissolve, a whip pan or a match cut can hide inside one "shot": if a strip shows two places, run again on that part with `--start`, `--end` and `--threshold 0.15`.
- For a fast or unclear move, run that shot again with `--start`, `--end` and `--frames 8`, into a new folder.
- One long shot with no cuts is normal for a walkthrough. Split it yourself by space (gate, lobby, living room).

## 3. Read each shot

| Look at | How to tell |
|---|---|
| Dolly or walk | Near things grow faster than far things. A zoom enlarges both equally. |
| Orbit | The building turns, and the background slides behind it. |
| Crane or drone | The horizon moves relative to the building. |
| Pan or tilt | Everything slides together, with no change between near and far. |
| Lens | Stretched corners and strong convergence: about 16-24 mm. Flat, stacked layers: 50 mm or more. |
| Height | Horizon at people's eyes: about 1.6 m. Above roofs: drone. |
| Light | Shadow direction and length give the sun. No clear shadows: overcast. Warm windows and blue sky: dusk. |
| 3D or filmed | Repeated trees or people, perfect edges, no camera shake and very clean reflections point to 3D. |

Also note materials, people, cars, plants, water, text on screen, logo moments and transitions. The script measures only the sound level, so say that the music itself was not heard.

## 4. Write the breakdown

1. **In one line:** what the film sells and how it feels.
2. **Facts:** length, format, fps, number of shots, average shot length.
3. **Shot list:** time, what we see, camera move, lens (estimate), light, what makes it work.
4. **What to take:** three to five ideas worth using. **What to leave:** what does not suit this client.
5. **Our version:** a shot list for the client's project, with seconds per shot, and what we need from them (plans, elevations, material list, logo, site photos).

Mark measured facts and estimates apart. Lens, sun angle and software are always estimates. Take the approach, not the work: do not copy another studio's building, footage, music, logo or text. To build it, go to `blender-archviz-video`; the shot list becomes its `shots`.
