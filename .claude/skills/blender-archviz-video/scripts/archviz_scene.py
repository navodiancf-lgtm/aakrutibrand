"""Build an architecture blockout with sun, sky, trees and an animated camera from one JSON spec, then
save it and optionally render frames.

A starting point for a film, not a finished building: replace the blockout with the client's model and
keep the light and the camera. Units are metres, Z is up, the front of the building faces -Y.
Usage, with Blender 5.2 or newer:
  blender -b --factory-startup -P archviz_scene.py -- --spec spec.json --save scene.blend
or with the official bpy package:
  python archviz_scene.py -- --spec spec.json --render out/f_ --frames 1,48 --size 960 540 --samples 24
"""
import argparse
import json
import math
import os
import random
import sys
import time

import bpy
from mathutils import Vector

BUILDING = {"width": 24.0, "depth": 14.0, "floors": 7, "floor_height": 3.1, "bays": 6, "balcony": 1.5}
SUN = {"elevation": 32.0, "azimuth": -50.0, "strength": 4.5, "sky": 0.07}
SHOT_KEYS = {"name", "seconds", "move", "from", "to", "look", "look_to", "lens", "degrees"}


def node(tree, kind):
    return next((n for n in tree.nodes if n.type == kind), None)


def material(name, color, rough=0.8, metal=0.0, transmission=0.0):
    mat = bpy.data.materials.new(name)
    bsdf = node(mat.node_tree, "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    bsdf.inputs["Transmission Weight"].default_value = transmission
    return mat


class Boxes:
    """Collect boxes per material, so a whole tower becomes a handful of objects."""

    def __init__(self, name):
        self.collection = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(self.collection)
        self.parts = {}

    def add(self, mat, lo, hi):
        verts, faces = self.parts.setdefault(mat, ([], []))
        n = len(verts)
        verts += [(x, y, z) for z in (lo[2], hi[2]) for x, y in
                  ((lo[0], lo[1]), (hi[0], lo[1]), (hi[0], hi[1]), (lo[0], hi[1]))]
        faces += [tuple(n + i for i in f) for f in
                  ((3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]

    def build(self):
        for mat, (verts, faces) in self.parts.items():
            me = bpy.data.meshes.new(f"{self.collection.name}_{mat.name}")
            me.from_pydata(verts, [], faces)
            me.materials.append(mat)
            self.collection.objects.link(bpy.data.objects.new(me.name, me))


def tower(b, m):
    boxes = Boxes("Building")
    w, d, fh, bays = b["width"], b["depth"], b["floor_height"], int(b["bays"])
    x0, y0, bay, slab, wall = -w / 2, -d / 2, w / bays, 0.18, 0.25
    top = b["floors"] * fh
    # Full-height pieces that only touch: two faces in the same plane would render as black patches.
    for side in (x0, x0 + w - wall):
        boxes.add(m["wall"], (side, y0 + 0.35, 0), (side + wall, -y0 - wall, top))
    boxes.add(m["wall"], (x0, -y0 - wall, 0), (x0 + w, -y0, top))
    for i in range(bays + 1):
        x = x0 + i * bay
        boxes.add(m["wall"], (max(x - 0.2, x0), y0, 0), (min(x + 0.2, x0 + w), y0 + 0.35, top))
    for f in range(int(b["floors"])):
        z = f * fh
        boxes.add(m["wall"], (x0 + wall, y0 + 0.12, z), (x0 + w - wall, -y0 - wall, z + slab))
        boxes.add(m["glass"], (x0 + wall, y0 + 0.2, z + slab), (x0 + w - wall, y0 + 0.24, z + fh))
        boxes.add(m["room"], (x0 + wall, y0 + 3.5, z + slab), (x0 + w - wall, -y0 - wall, z + fh))
        for i in range(bays):
            left, right = x0 + i * bay + 0.2, x0 + (i + 1) * bay - 0.2
            mid = (left + right) / 2
            boxes.add(m["frame"], (mid - 0.03, y0 + 0.14, z + slab), (mid + 0.03, y0 + 0.2, z + fh))
            if f and b["balcony"] > 0 and i % 2 == f % 2:
                front = y0 - b["balcony"]
                boxes.add(m["accent"], (left, front, z), (right, y0 + 0.12, z + slab))
                boxes.add(m["rail"], (left, front, z + slab), (right, front + 0.03, z + 1.15))
                boxes.add(m["frame"], (left, front - 0.01, z + 1.15), (right, front + 0.05, z + 1.2))
    boxes.add(m["wall"], (x0, y0, top), (x0 + w, -y0, top + slab))
    for lo, hi in (((x0, y0), (x0 + w, y0 + 0.2)), ((x0, -y0 - 0.2), (x0 + w, -y0)),
                   ((x0, y0 + 0.2), (x0 + 0.2, -y0 - 0.2)),
                   ((x0 + w - 0.2, y0 + 0.2), (x0 + w, -y0 - 0.2))):
        boxes.add(m["wall"], (*lo, top + slab), (*hi, top + 1.1))
    boxes.add(m["accent"], (-2.2, y0 - 2.6, 2.75), (2.2, y0, 2.95))  # entrance canopy
    boxes.build()
    return top + 1.1


def site(b, m, trees, seed):
    boxes = Boxes("Site")
    y0 = -b["depth"] / 2
    boxes.add(m["grass"], (-3000, -3000, -0.3), (3000, 3000, -0.05))
    boxes.add(m["paving"], (-b["width"] / 2 - 5, y0 - 9, -0.05), (b["width"] / 2 + 5, -y0 + 3, 0.0))
    boxes.add(m["road"], (-3000, y0 - 20, -0.05), (3000, y0 - 11, -0.02))
    boxes.build()
    rng = random.Random(seed)
    col = bpy.data.collections.new("Trees")
    bpy.context.scene.collection.children.link(col)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1)
    crown = bpy.context.active_object
    for v in crown.data.vertices:  # an uneven crown reads as foliage at a distance
        v.co *= 1 + rng.uniform(-0.13, 0.13)
    crown.data.shade_smooth()
    crown.data.materials.append(m["leaf"])
    bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=0.13, depth=1)
    trunk = bpy.context.active_object
    trunk.data.materials.append(m["trunk"])
    side = b["width"] / 2 + 8
    for i in range(trees):
        x, y = (-1) ** i * (side + rng.uniform(0, 26)), rng.uniform(y0 - 8, -y0 + 18)
        height, r = rng.uniform(2.2, 3.4), rng.uniform(1.5, 2.6)
        for kind, source, loc, scale in (("trunk", trunk, (x, y, height / 2), (1, 1, height)),
                                         ("crown", crown, (x, y, height + r * 0.6), (r, r, r * 1.15))):
            ob = bpy.data.objects.new(f"TREE_{i:02d}_{kind}", source.data)
            ob.location, ob.scale, ob.rotation_euler.z = loc, scale, rng.uniform(0, 6.28)
            col.objects.link(ob)
    for source in (crown, trunk):
        bpy.data.objects.remove(source, do_unlink=True)


def daylight(s):
    sc = bpy.context.scene
    el, az = math.radians(s["elevation"]), math.radians(s["azimuth"])
    data = bpy.data.lights.new("Sun", "SUN")
    data.energy, data.angle = s["strength"], math.radians(0.53)
    data.color = (1.0, 0.93, 0.84) if s["elevation"] > 15 else (1.0, 0.76, 0.52)
    sun = bpy.data.objects.new("Sun", data)
    to_sun = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
    sun.rotation_euler = to_sun.to_track_quat("Z", "Y").to_euler()
    sc.collection.objects.link(sun)
    sc.world = bpy.data.worlds.new("Sky")
    tree = sc.world.node_tree
    sky = tree.nodes.new("ShaderNodeTexSky")
    sky.sun_disc = False  # the Sun lamp already gives the direct light
    sky.sun_elevation, sky.sun_rotation = el, math.pi - az
    background = node(tree, "BACKGROUND") or tree.nodes.new("ShaderNodeBackground")
    output = node(tree, "OUTPUT_WORLD") or tree.nodes.new("ShaderNodeOutputWorld")
    background.inputs["Strength"].default_value = s["sky"]
    tree.links.new(sky.outputs[0], background.inputs["Color"])
    tree.links.new(background.outputs[0], output.inputs["Surface"])


def camera_at(shot, t):
    """Camera position and target at t in 0..1, with a soft start and stop."""
    t = t * t * (3 - 2 * t)
    start = Vector(shot["from"])
    look = Vector(shot["look"]).lerp(Vector(shot.get("look_to", shot["look"])), t)
    move = shot.get("move", "dolly")
    if move == "orbit":
        a = math.radians(shot.get("degrees", 40)) * t
        r = start - look
        return look + Vector((r.x * math.cos(a) - r.y * math.sin(a), r.x * math.sin(a) + r.y * math.cos(a), r.z)), look
    return (start if move == "static" else start.lerp(Vector(shot["to"]), t)), look


def animate(shots, fps):
    """One camera for the whole film. A key on every frame keeps cuts hard and moves exact."""
    sc = bpy.context.scene
    data = bpy.data.cameras.new("CAM_Main")
    cam = bpy.data.objects.new("CAM_Main", data)
    data.clip_end = 5000
    sc.collection.objects.link(cam)
    sc.camera, frame, report = cam, 1, []
    for n, shot in enumerate(shots, 1):
        unknown = set(shot) - SHOT_KEYS
        if unknown or shot.get("move", "dolly") not in {"dolly", "orbit", "static"}:
            raise ValueError(f"shot {n}: unknown keys {sorted(unknown)} or move {shot.get('move')!r}")
        count = max(2, round(shot["seconds"] * fps))
        for i in range(count):
            pos, look = camera_at(shot, i / (count - 1))
            cam.location, data.lens = pos, shot.get("lens", 28)
            cam.rotation_euler = (look - pos).to_track_quat("-Z", "Y").to_euler()
            cam.keyframe_insert("location", frame=frame + i)
            cam.keyframe_insert("rotation_euler", frame=frame + i)
            data.keyframe_insert("lens", frame=frame + i)
        name = shot.get("name", f"shot{n}")
        sc.timeline_markers.new(name, frame=frame)
        report.append({"name": name, "frames": [frame, frame + count - 1]})
        frame += count
    sc.frame_start, sc.frame_end = 1, frame - 1
    return report


def build(spec):
    if not spec.get("shots"):
        raise ValueError("the spec needs at least one shot")
    b, sun = {**BUILDING, **spec.get("building", {})}, {**SUN, **spec.get("sun", {})}
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.unit_settings.system, sc.render.fps = "METRIC", spec.get("fps", 24)
    sc.render.resolution_x, sc.render.resolution_y = spec.get("resolution", [1920, 1080])
    sc.render.engine = "CYCLES"
    m = {"wall": material("Wall", spec.get("wall", [0.78, 0.76, 0.72])),
         "accent": material("Accent", spec.get("accent", [0.32, 0.17, 0.09]), 0.6),
         "glass": material("Glass", (0.55, 0.65, 0.68), 0.03, 0.0, 0.75),
         "rail": material("Rail", (0.75, 0.85, 0.85), 0.03, 0.0, 0.9),
         "room": material("Room", (0.45, 0.38, 0.3)), "frame": material("Frame", (0.05, 0.05, 0.055), 0.4, 0.6),
         "grass": material("Grass", (0.07, 0.12, 0.035), 0.95), "paving": material("Paving", (0.42, 0.4, 0.37)),
         "road": material("Road", (0.06, 0.06, 0.065), 0.9), "leaf": material("Leaf", (0.05, 0.11, 0.025), 0.9),
         "trunk": material("Trunk", (0.12, 0.075, 0.045), 0.9)}
    height = tower(b, m)
    site(b, m, int(spec.get("trees", 24)), spec.get("seed", 1))
    daylight(sun)
    shots = animate(spec["shots"], sc.render.fps)
    return {"height_m": round(height, 2), "fps": sc.render.fps, "frames": sc.frame_end,
            "seconds": round(sc.frame_end / sc.render.fps, 2), "shots": shots}


def render(prefix, frames, size, samples):
    sc = bpy.context.scene
    if size:
        sc.render.resolution_x, sc.render.resolution_y = size
    sc.cycles.samples, sc.cycles.use_denoising = samples, True
    sc.render.use_persistent_data = True  # the scene is built once for all frames
    sc.render.image_settings.file_format = "PNG"
    start = time.monotonic()
    for frame in frames:
        sc.frame_set(frame)
        sc.render.filepath = f"{os.path.abspath(prefix)}{frame:04d}.png"
        bpy.ops.render.render(write_still=True)
    return round((time.monotonic() - start) / len(frames), 2)


def frame_list(text, last):
    if text == "all":
        return list(range(1, last + 1))
    frames = []
    for part in text.split(","):
        a, _, b = part.partition("-")
        frames += range(int(a), int(b or a) + 1)
    if any(not 1 <= f <= last for f in frames):
        raise ValueError(f"frames must be within 1-{last}")
    return frames


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    p.add_argument("--spec", required=True)
    p.add_argument("--save", help="write the scene as .blend")
    p.add_argument("--render", help="output prefix for PNG frames")
    p.add_argument("--frames", default="1", help="for example 1,48 or 1-96 or all")
    p.add_argument("--size", type=int, nargs=2)
    p.add_argument("--samples", type=int, default=32)
    args = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])
    with open(args.spec, encoding="utf-8") as f:
        result = build(json.load(f))
    if args.save:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.save))
    if args.render:
        os.makedirs(os.path.dirname(os.path.abspath(args.render)), exist_ok=True)
        result["sec_per_frame"] = render(args.render, frame_list(args.frames, result["frames"]), args.size, args.samples)
    print("RESULT " + json.dumps(result))
