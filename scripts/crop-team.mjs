/**
 * Crops every team photo to the same head-and-chest portrait (4:5) and saves a small WebP
 * next to it, e.g. public/team/vineeth.jpeg → public/team/vineeth.webp.
 *
 * Each photo needs its face box (x, y, size in pixels of the original, top-left origin):
 * the face is then placed at the same size and height in every portrait. To add someone,
 * put their photo in public/team, add a line below and run `node scripts/crop-team.mjs`.
 */
import sharp from "sharp";

const faces = {
  "ananthu.jpeg": [580, 833, 720],
  "arun.jpeg": [326, 393, 541],
  "jayasree.jpeg": [1756, 998, 297],
  "lijo.png": [272, 317, 490],
  "savio.jpeg": [266, 429, 456],
  "sreeja.jpeg": [831, 1364, 637],
  "vineeth.png": [855, 250, 357],
};

const OUT_W = 640, OUT_H = 800;
const WIDTH = 2.2; // portrait width, in face widths
const ABOVE = 0.8; // space above the face box, in face widths

for (const [file, [fx, fy, f]] of Object.entries(faces)) {
  const src = sharp(`public/team/${file}`).rotate();
  const { width: W, height: H } = await src.metadata();
  const w = Math.round(f * WIDTH), h = Math.round(w * (OUT_H / OUT_W));
  const left = Math.round(fx + f / 2 - w / 2), top = Math.round(fy - f * ABOVE);
  // Where the frame runs past the photo's edge, repeat the edge (plain backgrounds).
  const pad = { left: Math.max(0, -left), top: Math.max(0, -top), right: Math.max(0, left + w - W), bottom: Math.max(0, top + h - H) };
  const base = await src.extend({ ...pad, extendWith: "copy" }).toBuffer();
  const out = `public/team/${file.replace(/\.\w+$/, ".webp")}`;
  await sharp(base)
    .extract({ left: left + pad.left, top: top + pad.top, width: w, height: h })
    .resize(OUT_W, OUT_H)
    .webp({ quality: 80 })
    .toFile(out);
  console.log(out, pad);
}
await sharp("public/team/pixlverse.png").resize(800, 800).webp({ quality: 85 }).toFile("public/team/pixlverse.webp");
