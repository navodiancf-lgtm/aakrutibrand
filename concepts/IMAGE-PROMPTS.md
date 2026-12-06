# Dubai concepts: image & video assets

Three concept websites by Aakruti Branding for fictional Dubai projects (Sahrova, Lumarah, Verandor). The owner generated
the pictures and clips with ChatGPT and Google Flow from the prompts below; they are converted to WebP (plus a `-sm` copy
at 900px for phones) and live in `concepts/<site>/public/img/` and `/video/`.
Rules for any new asset: no text, no logos, no watermarks, no real brands or landmarks, photoreal, same light within one site.

### Sharpness
- **The limit is the image tool, not the upload.** The owner's Drive originals (Dec 2026) are exactly the size of the
  pictures sent in the chat: 1672x941 for 16:9, 1536x1024 for 3:2, 1254x1254 for 1:1. Re-encoding the site files from
  those PNGs gains only 1 to 3 dB, which the eye does not see, so it was not deployed. Sharper pages need bigger
  pictures (see "Sharper set" below). A Drive link or ZIP is still the best way to send them.
- Export every image at the highest resolution the tool offers. A full-screen 16:9 picture needs about 2560px wide to be
  sharp on a 1920 screen, and phones crop the middle of it, so height matters as much as width.
- `node tools/prep-images.cjs <folder>` (with `NODE_PATH=../node_modules`) turns a folder of originals named like the
  uploads (11.webp, 24.png ...) into the site files: WebP up to 2560px is copied as it is, anything bigger is scaled to
  2560px, and a 900px `-sm` copy is made for phones.
- Zooms in the pages are kept small (1.05 to 1.3x), because a still has no extra detail to zoom into.

## Sharper set (asked for Dec 2026, not received yet)
Why pages still look soft: a 1672x941 picture is stretched about 1.2x across a 1920 screen, and on a phone (portrait,
3x pixels) its 941px height is stretched to about 2500px, roughly 2.7x. Two fixes, both needed:
1. **Bigger files.** Make them in Google Flow (Nano Banana Pro) and download at 2K (4K if the plan offers it). The
   ChatGPT web app gives about 1672x941 for 16:9 even when 4K is asked for. Send one test picture first and check its
   pixel size before making the rest.
2. **A portrait copy for phones.** Each full-screen picture as 16:9 for screens and 9:16 for phones; the page switches by
   orientation with `<picture>` (to be added when the files arrive). A 9:16 picture is sharp on a phone even at 1K.

How to make them: upload the current site picture to Flow as a reference image, set the aspect ratio, and use this prompt
with the subject filled in. This keeps the look the page was designed around; the cut-outs and `mist.webp` are left
alone because they must match the villa cut-out set and the first frame of the Sahrova film.

> Use the uploaded image as the reference. Recreate the same scene as a {16:9 landscape | 9:16 vertical} frame: same
> camera height and angle, same light, colours, materials and furniture. Keep {subject} in the centre of the frame.
> Where the new frame is taller or wider than the reference, extend the scene naturally ({extend}). Photoreal
> architectural photography, crisp fine detail, sharp focus everywhere, no people, no text, no logos, no watermark.

| Name for Drive | Reference: owner's Drive file (site file) | {subject} | {extend} | Sizes |
|---|---|---|---|---|
| `verandor-hero` | `twilight-villa.png` (`verandor/img/hero.webp`) | the glowing glass living room of the villa, with its reflection in the pool below | more blue-hour sky above, more still pool water below | 16:9, 9:16 |
| `verandor-interior` | `moonlit-living.png` (`verandor/img/interior.webp`) | the sofa and round coffee table under the brass pendants | more ceiling with the pendants above, more oak floor and rug below | 16:9, 9:16 |
| `verandor-terrace` | `terrace-firelight.png` (`verandor/img/terrace.webp`) | the round fire pit | more night sky above, more stone floor below | 16:9, 9:16 |
| `verandor-stone` | `travertine.png` (`verandor/img/stone.webp`) | the travertine grain, filling the whole frame | more of the same stone surface | 16:9, 9:16 |
| `verandor-oak` | `oak.png` (`verandor/img/oak.webp`) | the oak grain, filling the whole frame | more of the same oak surface | 16:9, 9:16 |
| `verandor-brass` | `brass.png` (`verandor/img/brass.webp`) | the brushed brass edge | more of the dark surroundings and warm candle glow | 16:9, 9:16 |
| `sahrova-crown` | `rooftop-sunrise.png` (`sahrova/img/crown.webp`) | the long stone dining table with the olive trees, sun on the horizon | more sunrise sky above, more stone terrace below | 16:9, 9:16 |
| `sahrova-dune` | `desert-terrace-sunset.png` (`sahrova/img/dune.webp`) | the sofa beside the edge of the plunge pool, dunes in the mist beyond | more sky above, more pool deck below | 16:9, 9:16 |
| `sahrova-sky-loft` | `desert-sunrise-living.png` (`sahrova/img/sky-loft.webp`) | the sofa in front of the tall glass wall, dunes in the mist outside | more double-height ceiling above, more stone floor below | 16:9, 9:16 |
| `sahrova-dusk` | `twisting-skyscraper-mist.png` (`sahrova/img/dusk.webp`) | the twisting tower, its full height visible | more dusk sky above, more dunes below | 16:9, 9:16 |
| `sahrova-lounge` | `desert-dawn-living.png` (`sahrova/img/lounge.webp`) | the tall window with the olive tree in front of it | more ceiling above, more floor below | 9:16 only (arch) |
| `lumarah-interior` | `sunlit-villa-living.png` (`lumarah/img/interior.webp`) | the sofa in front of the glass wall to the pool and palms | more double-height ceiling above, more travertine floor below | 16:9, 9:16 |

Name the downloads `<name>-16x9.png` and `<name>-9x16.png` and put them in one Drive folder.
Left as they are: `lumarah/img/sky.webp` (a soft gradient shows no stretch), the villa cards (shown at card size), the
villa and palm cut-outs, `lifestyle.webp`, `mist.webp`.

Sahrova film on phones: the phone frames are a 608px-wide centre crop of the 16:9 film. For a sharp phone version,
make a 9:16 first frame from `spiral-tower-dunes.png` (`mist.webp`) with the prompt above (subject: "the distant tower, exactly in the centre",
extend: "more sky above, more rippled sand below"), then in Flow image-to-video, 9:16, 8 to 10 s, with prompt #2 of the
Sahrova table. The desktop film stays as it is (it is already shown at its own 1080p).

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
