# Dubai concepts: image & video assets

Three concept websites by Aakruti Branding for fictional Dubai projects (Sahrova, Lumarah, Verandor). The owner generated
the pictures and clips with ChatGPT and Google Flow from the prompts below; they are converted to WebP (plus a `-sm` copy
at 900px for phones) and live in `concepts/<site>/public/img/` and `/video/`.
Rules for any new asset: no text, no logos, no watermarks, no real brands or landmarks, photoreal, same light within one site.

## Sahrova (3D desert tower): built in code, no assets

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
`lumarah/frond.js` puts the halves back together with a small WebGL shader, so it is transparent on every browser.
The second clip (two palm crowns) is not used yet.

## Verandor (dark, cinematic, scroll to enter the house): all in, one optional extra
| File | What it is |
|---|---|
| `img/hero.webp` | desert villa at blue hour, glowing glass, reflecting pool (the zoom heads for the glass at 65% / 44%) |
| `img/interior.webp` | the living room at night: stone, oak, brass pendants, fireplace |
| `img/terrace.webp` | roof terrace at night, fire pit, desert and distant city lights |
| `img/stone.webp`, `oak.webp`, `brass.webp` | material close-ups |

The walk-through is built from the two stills (zoom into the glass, then a soft iris opens into the living room).
Optional upgrade: a real push-in clip.
- `video/push-in.mp4` (Flow, image-to-video from `hero`, 8s, 16:9, 1080p): one continuous slow dolly push forward through the
  open glass doors into the living room, no cuts, no people, steady camera.
