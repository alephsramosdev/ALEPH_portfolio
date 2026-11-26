import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og/fonts";
import { Monogram } from "@/lib/og/monogram";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<Monogram size={size.width} rounded />, {
    ...size,
    fonts: ogFonts,
  });
}
