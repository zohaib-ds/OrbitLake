import fs from "node:fs";
import path from "node:path";

/**
 * Checks at build time whether an image exists in /public.
 * Missing images show a tidy placeholder instead of a broken picture,
 * so the site looks finished even before your photos are added.
 */
export function hasPublicFile(src: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

export function availability(srcs: string[]): Record<string, boolean> {
  return Object.fromEntries(srcs.map((s) => [s, hasPublicFile(s)]));
}
