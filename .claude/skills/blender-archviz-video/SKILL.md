---
name: blender-archviz-video
description: Make architecture and real estate videos in Blender - exteriors, walkthroughs, orbit and drone shots - from plans, a client model or a reference breakdown, and deliver an MP4 under a size limit in MB. Use for 3D building films, elevations in motion, or to shrink a finished video.
---

# Architecture video in Blender

Blender 5.2 or newer. For detail on one stage use the matching skill: `blender-hardsurface-modeling` (facade parts), `blender-pbr-materials`, `blender-lighting-lookdev`, `blender-camera-framing`, `blender-environment-kits` (trees, ground), `blender-rendering`. A reference video goes through `video-reference-analysis` first.

## Before building

Collect: plans and elevations with dimensions, number of floors, floor height, material and colour list, north direction, site photos, film length, format (16:9, 9:16, 1:1) and the size limit in MB.

- **Do not invent the building.** A developer's buyers rely on it. Missing dimension or finish: ask, or use a plain stand-in and list it as an assumption.
- The film may show a project that does not exist yet. Suggest an "Artist's impression" line on screen, and let the client supply any RERA number and legal text. Never write these yourself.
- No prices on screen or in captions unless the client gives them for that film. None on the Aakruti website, ever.

## Run Blender

- **PC with Blender installed:** `blender -b --factory-startup -P SCRIPT -- ARGS`
- **Cloud session (no Blender app):** use Blender's official Python package, in a folder outside the repository. It needs Python 3.13 and downloads about 430 MB.

```bash
python3.13 -m venv ~/bpy-env && ~/bpy-env/bin/pip install bpy==5.3.1
~/bpy-env/bin/python SCRIPT -- ARGS
```

The `run_in_blender.py` runner in `blender-core` needs the Blender app. With the package, open the file with `bpy.ops.wm.open_mainfile(filepath=...)` and call a tool's `run(...)` from Python instead.

## 1. Blockout with real camera moves

Copy `example-spec.json`, set the building, sun and shots, then run the script as above, for example:

```bash
~/bpy-env/bin/python .claude/skills/blender-archviz-video/scripts/archviz_scene.py -- --spec spec.json --save scene.blend --render out/t_ --frames 1,48,96 --size 960 540 --samples 24
```

Metres, Z up, the front faces -Y. Moves are `dolly` (`from`, `to`), `orbit` (`from`, `degrees`, around `look`) and `static`. `look_to` moves the target. Sun `azimuth` is measured from the front: -50 lights it from the left. The tower is a stand-in to approve timing and angles. Replace the objects in the `Building` collection with the client's model (FBX, glTF, OBJ or USD, exported from SketchUp, Revit or 3ds Max) and keep the camera and light.

Camera: eye level 1.6 m, about 24-35 mm outside and 18-24 mm inside. One slow move per shot, 3-6 seconds. Keep the horizon level.

## 2. Approve cheaply, then render

1. First, middle and last frame of every shot. **Look at them**: cropped roof, camera inside a tree or wall, black patches (two faces in one plane), floating objects, blown-out walls.
2. A small full-length preview (640 x 360, 16 samples) for timing. Get the client's yes on this.
3. One final-quality frame. Multiply its time by the number of frames and tell the user before starting.
4. Final frames as a PNG sequence, never straight to MP4, so a stopped render continues from the next frame.

Measured in a 4-core cloud session without a GPU: 4.6 s a frame at 640 x 360 with 16 samples, 14.5 s at 960 x 540 with 24. A 30 second film is 720 frames, so previews fit there, but a Full HD final belongs on a PC with a graphics card.

## 3. Fit the size in MB

```bash
python3 .claude/skills/blender-archviz-video/scripts/fit_video.py "out/f_%04d.png" film.mp4 --max-mb 16 --fps 24
python3 .claude/skills/blender-archviz-video/scripts/fit_video.py master.mp4 small.mp4 --max-mb 8
```

It keeps the master, encodes H.264 in two passes, stays under the limit and lowers the frame size only when the bitrate is too thin (`smaller_frame` in the result). Upload limits change, so check the one for the place it will be posted. For a silent background video on the website, use `--no-audio`, aim for a few MB and add a poster image.

Open a few frames of the final MP4 before delivering. Report length, frame size, MB and every assumption made about the building.
