import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";

const DIR = "public/mockups";
// Files over this size get re-encoded; the huge hero phone gets resized too.
const LIMIT = 100 * 1024;
const RESIZE_TO_WIDTH = {
  "invitacion-quinceanera-rosadas.webp": 600,
};

const files = await readdir(DIR);

for (const name of files) {
  if (!name.endsWith(".webp")) continue;
  const path = `${DIR}/${name}`;
  const before = (await stat(path)).size;
  if (before <= LIMIT && !RESIZE_TO_WIDTH[name]) continue;

  let pipeline = sharp(path);
  const width = RESIZE_TO_WIDTH[name];
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  const out = await pipeline.webp({ quality: 78, effort: 5 }).toBuffer();
  const after = out.length;

  if (after < before) {
    await sharp(out).toFile(path);
    console.log(
      `${name}: ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`,
    );
  } else {
    console.log(`${name}: sin cambios (${(before / 1024).toFixed(0)} KB)`);
  }
}
