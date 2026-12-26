import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";

const W = 1200;
const H = 630;
const PHOTO_W = 300;
const PHOTO_H = 534;
const PHOTO_X = W - PHOTO_W - 64;
const PHOTO_Y = (H - PHOTO_H) / 2;

const OUT = "public/og/og-kit-emprende.png";
const PHOTO = "public/mockups/invitacion-boda-borgona.webp";

const sans = "Helvetica, Arial, sans-serif";
const serif = "Georgia, 'Times New Roman', serif";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#FCFAF7"/>
  <rect x="18" y="18" width="${W - 36}" height="${H - 36}" rx="10" fill="none" stroke="#856428" stroke-width="2"/>
  <text x="80" y="112" font-family="${sans}" font-size="22" font-weight="bold" letter-spacing="7" fill="#856428">NISQAKUNA</text>
  <text x="80" y="206" font-family="${serif}" font-size="62" font-weight="bold" fill="#1E2C46">Kit Emprende con</text>
  <text x="80" y="278" font-family="${serif}" font-size="62" font-weight="bold" fill="#1E2C46">Invitaciones Digitales</text>
  <rect x="80" y="316" width="110" height="4" fill="#856428"/>
  <text x="80" y="378" font-family="${sans}" font-size="29" fill="#3D4A5C">Más de 1.000 plantillas editables en Canva</text>
  <text x="80" y="420" font-family="${sans}" font-size="29" fill="#3D4A5C">+ guía de precios, scripts y licencia comercial</text>
  <rect x="80" y="472" width="368" height="72" rx="36" fill="#1E2C46"/>
  <text x="264" y="518" text-anchor="middle" font-family="${sans}" font-size="29" font-weight="bold" fill="#FCFAF7">$14.90 USD · pago único</text>
  <rect x="${PHOTO_X - 7}" y="${PHOTO_Y - 7}" width="${PHOTO_W + 14}" height="${PHOTO_H + 14}" rx="20" fill="#FFFFFF" stroke="#E4DCCF" stroke-width="2"/>
</svg>`;

const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_W}" height="${PHOTO_H}">
  <rect width="${PHOTO_W}" height="${PHOTO_H}" rx="16" fill="#FFFFFF"/>
</svg>`;

const photo = await sharp(PHOTO)
  .resize(PHOTO_W, PHOTO_H, { fit: "cover", position: "attention" })
  .png()
  .toBuffer();

const roundedPhoto = await sharp(photo)
  .composite([{ input: Buffer.from(mask), blend: "dest-in" }])
  .png()
  .toBuffer();

const base = await sharp(Buffer.from(svg)).png().toBuffer();

await mkdir("public/og", { recursive: true });
await sharp(base)
  .composite([{ input: roundedPhoto, left: PHOTO_X, top: PHOTO_Y }])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

const { size } = await stat(OUT);
console.log(`OK ${OUT} ${W}x${H} ${(size / 1024).toFixed(0)} KB`);
