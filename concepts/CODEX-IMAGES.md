# Image brief for Codex: sharper pictures for the three concept sites

You are making new picture files for three concept websites by Aakruti Branding (fictional Dubai real estate projects:
Sahrova, Verandor, Lumarah). The current pictures are only about 1672x941 pixels, so they look soft on large screens
and very soft on phones. Make the same pictures again at a higher resolution, plus tall versions for phones.

**Your job is only to make image files.** Do not edit any code or any existing file, do not commit, do not push.

## 0. Setup
1. The concept sites live on branch `claude/intelligent-clarke-u22kgh`:
   `git fetch origin claude/intelligent-clarke-u22kgh` and `git checkout claude/intelligent-clarke-u22kgh`.
2. Create the folder `concepts/_new-images/` (it is in `.gitignore`, so nothing in it gets committed).
3. Every input image below is a file in this repository. Read them from disk. If the image tool rejects WebP input,
   convert a copy to PNG inside `concepts/_new-images/_input/` and use that.

## 1. Tool and settings
- Use your image generation skill (`$imagegen`) with the newest GPT Image model you have (`gpt-image-2` or later).
- Use **edit mode with the input image as the reference**, so the composition and look stay the same.
- Settings for every image: `quality: "high"`, `output_format: "png"`, and the **exact `size`** given for the shot.
  Sizes used: 16:9 `2560x1440`, 9:16 `1440x2560`, 3:2 `2400x1600`, 4:5 `1600x2000`.
- About 27 images are needed. If this will use paid API credits, tell the user the count and wait for a yes first.

## 2. Check the size of every file (most important)
The whole point is resolution. A size you asked for is not proof of the size you got.
1. Make **V1 16:9 first** and read the saved file's real pixel size (for example
   `python -c "from PIL import Image; print(Image.open('concepts/_new-images/verandor-hero-16x9.png').size)"`).
2. If it is not exactly the size you asked for, **stop**. Report the size you got and the tool, model and mode you used.
   Do not continue, and never enlarge a small result with a resizer or upscaler to reach the size.
3. If the API refuses a size as unsupported, use the largest size it accepts with the same aspect ratio
   (sides in multiples of 16, at least 1920 on the long side), and write that in the report.
4. Check the size of every later file the same way.

## 3. Check the picture
Look at each result. Make it again (once) if it has any of these: text, letters, logos, watermarks, signatures; warped
or melted architecture; people (except shot L5); a recognisable real building or skyline (for example Burj Khalifa);
the subject not where the shot says; a clearly different light, season or time of day from the input.

## 4. Prompts
Build each prompt from one template plus the site look, filled in from the shot. Use the text exactly.

**SAME** (same shape as the input):
> Use the input image as the reference. Recreate this exact scene at a higher level of detail: same composition, same
> camera position and angle, same light, colours, materials, furniture and objects. Do not add, remove or move
> anything. Render crisp fine detail and sharp focus everywhere. {LOOK}

**REFRAME** (a different shape from the input):
> Use the input image as the reference. Recreate the same scene as a {ORIENTATION} frame: same camera height and angle,
> same light, colours, materials and objects. Keep {SUBJECT} in the centre of the frame. Where the new frame is taller
> or wider than the reference, extend the scene naturally: {EXTEND}. Render crisp fine detail and sharp focus
> everywhere. {LOOK}

{ORIENTATION} is `tall vertical 9:16` for 9:16 shots and `wide horizontal 16:9` for 16:9 shots.

**Site looks ({LOOK}):**
- **Verandor:** Photoreal architectural photography at blue hour and night, dark cinematic mood, warm amber light
  against deep blue, travertine stone, oak and brushed brass, soft reflections. No people, no text, no logos, no
  watermark, no recognisable buildings or landmarks.
- **Sahrova:** Photoreal architectural photography, bright low-contrast warm palette of bone, sand and pale grey, soft
  desert mist, diffused sunrise light, large calm empty areas. No people, no cars, no text, no logos, no watermark, no
  recognisable buildings or landmarks.
- **Lumarah:** Photoreal architectural photography, bright sunny Dubai coastal luxury, white architecture, travertine,
  oak and linen, turquoise water, palms, clean natural light. No people, no text, no logos, no watermark; any distant
  skyline is hazy and generic with no recognisable buildings.

## 5. Shots (save as `concepts/_new-images/<file>`)

### Verandor (`concepts/verandor/public/img/`)
| # | Input | Output file | Size | Template | {SUBJECT} | {EXTEND} |
|---|---|---|---|---|---|---|
| V1 | `hero.webp` | `verandor-hero-16x9.png` | 2560x1440 | SAME | | |
| V1 | `hero.webp` | `verandor-hero-9x16.png` | 1440x2560 | REFRAME | the glowing glass living room of the villa, with its reflection in the pool below | more blue-hour sky above, more still pool water below |
| V2 | `interior.webp` | `verandor-interior-16x9.png` | 2560x1440 | SAME | | |
| V2 | `interior.webp` | `verandor-interior-9x16.png` | 1440x2560 | REFRAME | the sofa and round coffee table under the brass pendants | more ceiling with the pendants above, more oak floor and rug below |
| V3 | `terrace.webp` | `verandor-terrace-16x9.png` | 2560x1440 | SAME | | |
| V3 | `terrace.webp` | `verandor-terrace-9x16.png` | 1440x2560 | REFRAME | the round fire pit | more night sky above, more stone floor below |
| V4 | `stone.webp` | `verandor-stone-16x9.png` | 2560x1440 | REFRAME | the travertine grain, filling the whole frame | more of the same stone surface |
| V4 | `stone.webp` | `verandor-stone-9x16.png` | 1440x2560 | REFRAME | the travertine grain, filling the whole frame | more of the same stone surface |
| V5 | `oak.webp` | `verandor-oak-16x9.png` | 2560x1440 | REFRAME | the oak grain, filling the whole frame | more of the same oak surface |
| V5 | `oak.webp` | `verandor-oak-9x16.png` | 1440x2560 | REFRAME | the oak grain, filling the whole frame | more of the same oak surface |
| V6 | `brass.webp` | `verandor-brass-16x9.png` | 2560x1440 | REFRAME | the brushed brass edge | more of the dark surroundings and warm candle glow |
| V6 | `brass.webp` | `verandor-brass-9x16.png` | 1440x2560 | REFRAME | the brushed brass edge | more of the dark surroundings and warm candle glow |

### Sahrova (`concepts/sahrova/public/img/`)
| # | Input | Output file | Size | Template | {SUBJECT} | {EXTEND} |
|---|---|---|---|---|---|---|
| S1 | `crown.webp` | `sahrova-crown-16x9.png` | 2560x1440 | SAME | | |
| S1 | `crown.webp` | `sahrova-crown-9x16.png` | 1440x2560 | REFRAME | the long stone dining table with the olive trees, sun on the horizon | more sunrise sky above, more stone terrace below |
| S2 | `dune.webp` | `sahrova-dune-16x9.png` | 2560x1440 | SAME | | |
| S2 | `dune.webp` | `sahrova-dune-9x16.png` | 1440x2560 | REFRAME | the sofa beside the edge of the plunge pool, dunes in the mist beyond | more sky above, more pool deck below |
| S3 | `sky-loft.webp` | `sahrova-sky-loft-16x9.png` | 2560x1440 | SAME | | |
| S3 | `sky-loft.webp` | `sahrova-sky-loft-9x16.png` | 1440x2560 | REFRAME | the sofa in front of the tall glass wall, dunes in the mist outside | more double-height ceiling above, more stone floor below |
| S4 | `dusk.webp` | `sahrova-dusk-16x9.png` | 2560x1440 | SAME | | |
| S4 | `dusk.webp` | `sahrova-dusk-9x16.png` | 1440x2560 | REFRAME | the twisting tower, its full height visible | more dusk sky above, more dunes below |
| S5 | `lounge.webp` | `sahrova-lounge-9x16.png` | 1440x2560 | REFRAME | the tall window with the olive tree in front of it | more ceiling above, more floor below |

### Lumarah (`concepts/lumarah/public/img/`)
| # | Input | Output file | Size | Template | {SUBJECT} | {EXTEND} |
|---|---|---|---|---|---|---|
| L1 | `interior.webp` | `lumarah-interior-16x9.png` | 2560x1440 | SAME | | |
| L1 | `interior.webp` | `lumarah-interior-9x16.png` | 1440x2560 | REFRAME | the sofa in front of the glass wall to the pool and palms | more double-height ceiling above, more travertine floor below |
| L2 | `villa-shore.webp` | `lumarah-villa-shore-3x2.png` | 2400x1600 | SAME | | |
| L3 | `villa-garden.webp` | `lumarah-villa-garden-3x2.png` | 2400x1600 | SAME | | |
| L4 | `villa-sky.webp` | `lumarah-villa-sky-3x2.png` | 2400x1600 | SAME | | |
| L5 | `lifestyle.webp` | `lumarah-lifestyle-4x5.png` | 1600x2000 | SAME | | |

L5 shows one man seen from behind at the pool edge: for this shot only, replace "No people" in the Lumarah look with
"Exactly one person, seen from behind, as in the reference".

## 6. Leave these alone
- `sahrova/public/img/mist.webp` and everything in `sahrova/public/frames/`: they must match the first frame of the
  drone film.
- `lumarah/public/img/villa.webp` and `palm.webp`: transparent cut-outs that are laid out together in the hero.
- `lumarah/public/img/sky.webp`: a soft gradient, a bigger file would not look different.
- All videos (`lumarah/public/video/`), and everything outside `concepts/` (the main Aakruti site uses real work only).
- All `-sm.webp` files: they are made from the big files later.

## 7. When you finish
Write `concepts/_new-images/REPORT.md` with one row per file: file name, real pixel size, how many tries, notes
(anything regenerated, any size the API refused). Then tell the user: "Upload the folder `concepts/_new-images` to
Google Drive (or zip it) and send the link to Claude." Claude converts the files for the web, adds the phone versions to
the pages and deploys.
