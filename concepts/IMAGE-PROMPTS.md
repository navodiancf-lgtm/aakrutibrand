# Dubai concepts: image & video assets

Three concept websites by Aakruti Branding for fictional Dubai projects (Sahrova, Lumarah, Verandor). The owner generated
the pictures and clips with ChatGPT and Google Flow from the prompts below; they are converted to WebP (plus a `-sm` copy
at 900px for phones) and live in `concepts/<site>/public/img/` and `/video/`.
Rules for any new asset: no text, no logos, no watermarks, no real brands or landmarks, photoreal, same light within one site.

### Sharpness
- **Send originals as a ZIP (or a Drive link), not as pictures in the chat.** Pictures pasted into the chat arrive
  shrunk to about 1.5 megapixels (1672x941 for 16:9); videos and ZIP files arrive untouched.
- Export every image at the highest resolution the tool offers. A full-screen 16:9 picture needs about 2560px wide to be
  sharp on a 1920 screen, and phones crop the middle of it, so height matters as much as width.
- `node tools/prep-images.cjs <folder>` (with `NODE_PATH=../node_modules`) turns a folder of originals named like the
  uploads (11.webp, 24.png ...) into the site files: WebP up to 2560px is copied as it is, anything bigger is scaled to
  2560px, and a 900px `-sm` copy is made for phones.
- Zooms in the pages are kept small (1.05 to 1.3x), because a still has no extra detail to zoom into.

## Sahrova (desert tower in mist): all in
The page is built around the owner's drone flythrough, scrubbed by the scroll on a canvas, plus five stills.
The film is cut into 120 WebP frames (every 2nd frame of the 10 s, 24 fps clip, audio dropped):
`public/frames/d/001-120.webp` at the clip's own 1920x1080 for landscape screens and `public/frames/m/` as a 608x1080
centre crop for phones (about 4.4 MB and 2.7 MB). A 9:16 version of the same flight (1080x1920) would make phones sharp. Reduced motion shows `mist.webp` instead and loads no frames.

| File | Where it is used | Prompt used |
|---|---|---|
| `frames/d/`, `frames/m/` | hero flythrough, "SAH ROVA" parts around the tower, then three lines as the camera climbs | #2 below (Flow, from #1) |
| `img/mist.webp` | hero still for reduced motion | #1 below |
| `img/dune.webp` | Residences I, Dune Residences | #5 |
| `img/sky-loft.webp` | Residences II, Sky Lofts | #4 |
| `img/crown.webp` | Residences III, Crown Penthouses | #6 |
| `img/lounge.webp` | Amenities arch (a mirrored take of the Sky Loft room, cropped to the window and olive tree) | #4 |
| `img/dusk.webp` | Location, "Between city & sand." | #3 |

To recut the frames from a new clip:
```bash
ffmpeg -i flythrough.mp4 -an -vf "select=not(mod(n\,2))" -fps_mode vfr -c:v libwebp -quality 75 frames/d/%03d.webp
ffmpeg -i flythrough.mp4 -an -vf "select=not(mod(n\,2)),crop=608:1080:656:0" -fps_mode vfr -c:v libwebp -quality 68 frames/m/%03d.webp
```
`main.js` expects 120 frames; change `COUNT` there if the clip is longer.

Prompts, for reference or for more shots in the same look. Every Sahrova prompt used these two sentences:
- **Tower:** a slender residential tower about sixty storeys tall rising alone from desert dunes; every floor is turned a
  few degrees more than the one below, so the facade twists gently as it rises; white stone floor slabs alternate with
  bands of smoky glass, a thin gold line every eighth floor, a simple flat crown; not resembling any existing building.
- **Look:** photoreal architectural photography, bright low-contrast warm monochrome of bone, sand and pale grey, soft
  morning mist, diffused light, large calm empty areas, no people, no cars, no text, no logos, no watermark.

| # | Shot | Tool, size | Prompt (add the Tower + Look sentences) |
|---|---|---|---|
| 1 | tower start | ChatGPT, 16:9 | Wide establishing view from just above the dunes at dawn. The tower stands far away, exactly in the centre of the frame, its lower half lost in mist. Sky fills the top 60%. Empty rippled sand in the foreground. This is the first frame of the flythrough. |
| 2 | flythrough | Flow, image-to-video from #1, 8 to 10 s, 16:9, 1080p | One continuous drone move with no cuts: fly forward low over the dunes toward the tower at a steady speed, the mist parting as we pass, then rise smoothly up the twisting facade and finish just above the crown, with the crown centred and a sea of mist below. The tower stays centred the whole time. Constant speed, no shake, no speed ramps. |
| 3 | tower at dusk | ChatGPT, 16:9 | The same tower from the same distance at dusk: warm gold light on one side, windows softly glowing, dunes in cool blue shadow, a faint city glow on the far horizon with no recognisable buildings. Tower centred. |
| 4 | sky loft | ChatGPT, 3:2 | Inside a high floor of the tower: a double-height living room with a full glass wall looking over misty dunes at morning, pale stone floor, linen sofa, oak table, nobody there. |
| 5 | dune residence | ChatGPT, 3:2 | A wide private terrace on the tower with a plunge pool at the edge, loungers, and the dunes far below in soft mist. |
| 6 | crown penthouse | ChatGPT, 3:2 | The roof garden at the very top of the tower: olive trees in stone planters, a long table, and an endless sea of mist below with the sun just risen. |
| 7 | pool (optional, not made) | ChatGPT, 4:5 | An infinity pool at the foot of the tower that seems to pour straight into the dunes, still water reflecting the tower, mist. |
| 8 | mist (optional, not made) | Flow, 10 s, 16:9 | Slow drifting fog on a pure black background, locked camera, no other objects, seamless and even. (Would be laid over the page with a screen blend for depth.) |


## Lumarah (bright, giant name behind a villa, layered parallax): all in
| File | What it is | Prompt used |
|---|---|---|
| `img/sky.webp` | clean sky, sun top-left | Clean Dubai sky only, deep blue at top fading to pale near the horizon, two thin wispy clouds, nothing on the ground. |
| `img/villa.webp` | villa cutout (transparent) | Modern two-storey villa, white cantilevered slabs, floor-to-ceiling glass, oak cladding, infinity pool in front, isolated cutout. |
| `img/palm.webp` | palm cutout (transparent; mirrored in CSS for the right side) | One tall coconut palm, full trunk and crown, isolated cutout. |
| `img/villa-shore.webp`, `villa-garden.webp`, `villa-sky.webp` | the three villa types | Villa on the beach / in a lush walled garden / on a rooftop with skyline haze. |
| `img/lifestyle.webp` | golden-hour pool, person from behind | Infinity pool at golden hour, one person seen from behind at the edge, sea horizon. |
| `img/interior.webp` | double-height living room | Travertine floor, oak, linen sofa, glass wall to the pool. |
| `video/frond.mp4`, `frond.webm` | palm frond swaying, in front of the hero | Flow: palm fronds swaying gently on a pure green screen, locked camera. |

How the frond clip was made web-ready: the 10s green-screen clip was looped with a 1.5s crossfade (8.5s seamless loop),
keyed with ffmpeg `chromakey=0x1BC140:0.11:0.06` (no despill, it turned the leaves grey), premultiplied, and packed as
colour on top / alpha mask below in one 1024x1152 video (H.264 for Safari and iPhone, VP9 for the rest, about 1.4MB each).
The closing palms also have a sharper cut for screens 900px and wider, keyed straight from the 1080p clip:
`palms-hd.mp4|webm`, 1440x1620 (about 4 MB and 3 MB), fetched only when the last section comes near.
`lumarah/frond.js` puts the halves back together with a small WebGL shader, so it is transparent on every browser.
The second clip (two palm crowns) is not used yet.

## Verandor (dark, cinematic, scroll to enter the house): all in, one optional extra
| File | What it is |
|---|---|
| `img/hero.webp` | desert villa at blue hour, glowing glass, reflecting pool (the zoom heads for the glass at 65% / 44%) |
| `img/interior.webp` | the living room at night: stone, oak, brass pendants, fireplace |
| `img/terrace.webp` | roof terrace at night, fire pit, desert and distant city lights |
| `img/stone.webp`, `oak.webp`, `brass.webp` | material close-ups |

The walk-through is built from the two stills: a short push toward the glass (1.3x) while the house goes out of focus,
then a soft iris opens into the living room. A still cannot take a deep zoom without breaking up, so the real upgrade is
a push-in clip, scrubbed like the Sahrova flythrough:
- `video/push-in.mp4` (Flow, image-to-video from `hero`, 8s, 16:9, 1080p): one continuous slow dolly push forward through the
  open glass doors into the living room, no cuts, no people, steady camera.
