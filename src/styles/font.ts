import { Atkinson_Hyperlegible_Next } from "next/font/google";

/**
 * Atkinson Hyperlegible Next, drawn by the Braille Institute for readers with
 * low vision. Next.js downloads it once when the site is built and serves it
 * from our own domain, so visitors' browsers never contact Google for it.
 */
export const siteFont = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-site",
  display: "swap",
});
