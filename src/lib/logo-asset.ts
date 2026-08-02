import { readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

export const logoFilePath = join(process.cwd(), "docs", "Acubent_pngLogo.png");
export const logoLightFilePath = join(
  process.cwd(),
  "docs",
  "Acubent_white_Background_Logo.png"
);

export function getLogoPng() {
  return readFileSync(logoFilePath);
}

export function getLogoLightPng() {
  return readFileSync(logoLightFilePath);
}

export const logoPngHeaders = {
  "Content-Type": "image/png",
  "Cache-Control": "public, max-age=86400, immutable",
} as const;

let faviconCache: Buffer | null = null;

export async function getFaviconPng() {
  if (faviconCache) return faviconCache;

  const source = getLogoPng();
  const metadata = await sharp(source).metadata();
  const width = metadata.width ?? 512;
  const height = metadata.height ?? 512;

  const cropLeft = Math.round(width * 0.06);
  const cropTop = Math.round(height * 0.02);
  const cropWidth = Math.round(width * 0.88);
  const cropHeight = Math.round(height * 0.54);

  faviconCache = await sharp(source)
    .extract({
      left: cropLeft,
      top: cropTop,
      width: cropWidth,
      height: cropHeight,
    })
    .resize(192, 192, {
      fit: "cover",
      position: "centre",
    })
    .png()
    .toBuffer();

  return faviconCache;
}
