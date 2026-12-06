/**
 * A scroll-scrubbed film: a numbered WebP sequence (001.webp ...) drawn on a canvas.
 *
 * - The canvas is sized once to the frames' own size; CSS (object-fit: cover) fits it to the screen,
 *   so every draw is a plain 1:1 copy and resizing needs nothing.
 * - Frames load coarse to fine (first, last, then every 16th, 8th, 4th ...), so the whole scroll works
 *   early and fills in; the nearest loaded frame is drawn until the exact one arrives.
 * - Frames stay as <img> elements: decoding all of them up front would cost hundreds of MB on a phone.
 * - With Save-Data on, only every 4th frame is fetched.
 */
export function filmSequence(canvas, { dir, count, width, height, concurrency = 6, onFail }) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const frames = new Array(count);
  const saveData = navigator.connection?.saveData === true;

  const order = [];
  const queued = new Uint8Array(count);
  const add = (i) => {
    if (queued[i] || (saveData && i % 4 && i !== count - 1)) return;
    queued[i] = 1;
    order.push(i);
  };
  add(0);
  add(count - 1);
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) add(i);

  let want = 0;
  let shown = -1;
  const nearest = (i) => {
    for (let d = 0; d < count; d++) {
      if (frames[i - d]) return i - d;
      if (frames[i + d]) return i + d;
    }
    return -1;
  };
  const draw = () => {
    const j = nearest(want);
    if (j < 0 || j === shown) return;
    ctx.drawImage(frames[j], 0, 0, width, height);
    shown = j;
    canvas.dataset.frame = String(j);
  };

  let next = 0;
  let settled = 0;
  const pump = () => {
    if (next >= order.length) return;
    const i = order[next++];
    const img = new Image();
    img.decoding = "async";
    img.src = `${dir}/${String(i + 1).padStart(3, "0")}.webp`;
    img
      .decode()
      .then(
        () => {
          frames[i] = img;
          canvas.classList.add("is-live");
          draw();
        },
        () => {
          if (i === 0) onFail?.();
        },
      )
      .finally(() => {
        if (++settled === order.length) canvas.classList.add("is-loaded");
        pump();
      });
  };
  for (let k = 0; k < concurrency; k++) pump();

  return {
    set(f) {
      want = Math.max(0, Math.min(count - 1, Math.round(f)));
      draw();
    },
  };
}
