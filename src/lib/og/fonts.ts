import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ImageResponse } from "next/og";

type ImageResponseOptions = NonNullable<
  ConstructorParameters<typeof ImageResponse>[1]
>;
type OgFont = NonNullable<ImageResponseOptions["fonts"]>[number];

// O ImageResponse (Satori) não lê woff2, e o next/font só entrega woff2.
// Por isso as imagens usam os .woff dos pacotes do Fontsource.
const fontFile = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

const [serif, serifItalic, sans, sansMedium] = await Promise.all([
  fontFile("instrument-serif", "instrument-serif-latin-400-normal.woff"),
  fontFile("instrument-serif", "instrument-serif-latin-400-italic.woff"),
  fontFile("inter", "inter-latin-400-normal.woff"),
  fontFile("inter", "inter-latin-500-normal.woff"),
]);

export const ogFonts: OgFont[] = [
  { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
  { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
  { name: "Inter", data: sans, style: "normal", weight: 400 },
  { name: "Inter", data: sansMedium, style: "normal", weight: 500 },
];
