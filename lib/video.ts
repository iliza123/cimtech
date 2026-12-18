/**
 * Inject Cloudinary video transformations, replacing any existing
 * transform segment between `/upload/` and the public id.
 */
export function withCloudinaryVideoTransforms(
  url: string,
  transforms: string
): string {
  if (!url || !transforms) return url;
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }

  // /upload/<optional transforms>/<public_id>.mp4  →  /upload/<new transforms>/<public_id>.mp4
  return url.replace(
    /\/upload\/(?:[^/]+\/)*(?=[^/]+\.mp4(?:\?|$))/,
    `/upload/${transforms}/`
  );
}

export const HERO_VIDEO_BASE =
  process.env.NEXT_PUBLIC_HERO_VIDEO_URL ||
  "https://res.cloudinary.com/xr6jyxtv/video/upload/f_mp4,q_auto/cnc-machining-hero.mp4";

/** Short early clip for the calm homepage hero (~seconds 1–8). */
export const HERO_VIDEO_HOME = withCloudinaryVideoTransforms(
  HERO_VIDEO_BASE,
  "so_1,eo_8,f_mp4,q_auto"
);

/** Later stretch for Capabilities shop-floor ambience (~seconds 14–30). */
export const HERO_VIDEO_CAPABILITIES = withCloudinaryVideoTransforms(
  HERO_VIDEO_BASE,
  "so_14,eo_30,f_mp4,q_auto"
);
