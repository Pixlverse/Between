import sharp from "sharp";
const root = process.argv[2];
const b = `${root}/public/brand`;
// 1) Slate logo: trim transparent padding.
await sharp(`${root}/design-reference/brand/logo-slate-original.png`).trim().png().toFile(`${b}/logo-slate.png`);
// 2) Light logo for dark backgrounds: recolour slate pixels, keep alpha.
const { data, info } = await sharp(`${b}/logo-slate.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const [r, bl, a] = [data[i], data[i + 2], data[i + 3]];
  if (!a) continue;
  const isBlue = bl > 180 && r < 120;           // the square stays blue
  if (isBlue) continue;
  const isGrey = r > 70;                          // "global" (#5F646E-ish) vs letters (#1C2131)
  const c = isGrey ? [180, 188, 201] : [241, 242, 244];
  data[i] = c[0]; data[i + 1] = c[1]; data[i + 2] = c[2];
}
await sharp(data, { raw: info }).png().toFile(`${b}/logo-light.png`);
// 3) App icons for the browser tab and home screen.
await sharp(`${b}/app-icon.png`).resize(512, 512).png().toFile(`${root}/src/app/icon.png`);
await sharp(`${b}/app-icon.png`).resize(180, 180).flatten({ background: "#1B2130" }).png().toFile(`${root}/src/app/apple-icon.png`);
await sharp(`${b}/app-icon.png`).resize(192, 192).png().toFile(`${b}/icon-192.png`);
await sharp(`${b}/app-icon.png`).resize(512, 512).png().toFile(`${b}/icon-512.png`);
for (const f of ["logo-slate.png", "logo-light.png"]) {
  const m = await sharp(`${b}/${f}`).metadata(); console.log(f, m.width, m.height);
}
