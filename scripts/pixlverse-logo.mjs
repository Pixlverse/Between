// Makes transparent Pixlverse wordmarks from the supplied logo (dark text on white).
// node scripts/pixlverse-logo.mjs
import sharp from "sharp";

const src = "design-reference/brand/pixlverse-original.png";
const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });

async function make(out, rgb) {
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    px[i * 4] = rgb[0];
    px[i * 4 + 1] = rgb[1];
    px[i * 4 + 2] = rgb[2];
    px[i * 4 + 3] = 255 - data[i]; // white becomes transparent, ink stays solid
  }
  await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .resize({ width: 800 })
    .png()
    .toFile(out);
  console.log(out, (await sharp(out).metadata()).width, (await sharp(out).metadata()).height);
}

await make("public/brand/pixlverse-light.png", [241, 242, 244]);
await make("public/brand/pixlverse-dark.png", [27, 33, 48]);
