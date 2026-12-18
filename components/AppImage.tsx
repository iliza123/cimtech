import NextImage, { type ImageProps } from "next/image";

/**
 * Site-wide image defaults — Next.js defaults to quality 75, which looks soft
 * on large photography. Prefer 92 unless a call site overrides.
 */
export function AppImage({ quality = 92, ...props }: ImageProps) {
  return <NextImage quality={quality} {...props} />;
}
