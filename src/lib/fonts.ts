import { Geist } from "next/font/google";
import localFont from "next/font/local";

/** Primary UI font for Latin text. */
export const fontSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Burmese (Myanmar script) font: Pyidaungsu 2.5.3 (SIL Open Font License 1.1).
 *
 * - unicode-range limits it to Myanmar characters, so Latin text in a Burmese
 *   paragraph still renders in Geist, and the files download only when
 *   Myanmar text is on the page.
 * - Not preloaded, so pages without Burmese text do not fetch it.
 * - adjustFontFallback is off: the generated Arial fallback face has no
 *   unicode-range and would otherwise take Latin text away from Geist.
 */
export const fontMyanmar = localFont({
  src: [
    {
      path: "../fonts/Pyidaungsu-2.5.3_Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Pyidaungsu-2.5.3_Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-pyidaungsu",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+1000-109F, U+200C-200D, U+25CC, U+A9E0-A9FE, U+AA60-AA7F",
    },
  ],
});
