/**
 * Compress (if needed) + upload the home hero video to Cloudinary.
 *
 * Prerequisites:
 * 1. Free Cloudinary account: https://cloudinary.com/users/register_free
 * 2. Copy Cloud name / API Key / API Secret from the Dashboard
 * 3. Put them in .env (see below), then run:
 *      npm run upload:hero-video
 *
 * Writes NEXT_PUBLIC_HERO_VIDEO_URL into .env on success.
 */
import { existsSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { config as loadEnv } from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import ffmpegInstaller from "@ffmpeg-installer/ffmpeg";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
loadEnv({ path: join(root, ".env") });

const SOURCE = join(root, "public", "videos", "cnc-machining.mp4");
const COMPRESSED = join(root, "public", "videos", "cnc-machining-hero.mp4");
const MAX_FREE_MB = 95; // Cloudinary free plan max is 100 MB
const PUBLIC_ID = "cimtech/hero-cnc-machining";

function requireEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    console.error(`Missing ${name}. Add it to .env (see comments in that file).`);
    process.exit(1);
  }
  return value;
}

function findFfmpeg() {
  if (process.env.FFMPEG_PATH && existsSync(process.env.FFMPEG_PATH)) {
    return process.env.FFMPEG_PATH;
  }
  if (ffmpegInstaller?.path && existsSync(ffmpegInstaller.path)) {
    return ffmpegInstaller.path;
  }
  const local = join(root, ".tools", "ffmpeg", "bin", "ffmpeg.exe");
  if (existsSync(local)) return local;
  const which = spawnSync(process.platform === "win32" ? "where" : "which", ["ffmpeg"], {
    encoding: "utf8",
  });
  if (which.status === 0) {
    return which.stdout.trim().split(/\r?\n/)[0];
  }
  return null;
}

function mb(path) {
  return statSync(path).size / (1024 * 1024);
}

function compressIfNeeded(inputPath) {
  const sizeMb = mb(inputPath);
  if (sizeMb <= MAX_FREE_MB && inputPath.endsWith("-hero.mp4")) {
    console.log(`Using existing compressed file (${sizeMb.toFixed(1)} MB)`);
    return inputPath;
  }
  if (sizeMb <= MAX_FREE_MB) {
    console.log(`Source is ${sizeMb.toFixed(1)} MB — under free limit, uploading as-is.`);
    return inputPath;
  }

  const ffmpeg = findFfmpeg();
  if (!ffmpeg) {
    console.error(
      `Video is ${sizeMb.toFixed(1)} MB (Cloudinary free max is 100 MB).\n` +
        `Install ffmpeg or place it at .tools/ffmpeg/bin/ffmpeg.exe, then re-run.`,
    );
    process.exit(1);
  }

  console.log(`Compressing ${sizeMb.toFixed(1)} MB → target under ${MAX_FREE_MB} MB…`);
  const result = spawnSync(
    ffmpeg,
    [
      "-y",
      "-i",
      inputPath,
      "-vf",
      "scale=1920:-2",
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      "28",
      "-an",
      "-movflags",
      "+faststart",
      "-pix_fmt",
      "yuv420p",
      COMPRESSED,
    ],
    { stdio: "inherit" },
  );

  if (result.status !== 0) {
    console.error("ffmpeg compression failed.");
    process.exit(1);
  }

  const outMb = mb(COMPRESSED);
  console.log(`Compressed to ${outMb.toFixed(1)} MB`);
  if (outMb > MAX_FREE_MB) {
    console.error(`Still over ${MAX_FREE_MB} MB. Re-run with a higher CRF (e.g. 30) or shorter clip.`);
    process.exit(1);
  }
  return COMPRESSED;
}

function upsertEnvVar(key, value) {
  const envPath = join(root, ".env");
  let text = existsSync(envPath) ? readFileSync(envPath, "utf8") : "";
  const line = `${key}=${value}`;
  if (new RegExp(`^#?\\s*${key}=.*$`, "m").test(text)) {
    text = text.replace(new RegExp(`^#?\\s*${key}=.*$`, "m"), line);
  } else {
    text = `${text.trimEnd()}\n\n${line}\n`;
  }
  writeFileSync(envPath, text, "utf8");
}

async function main() {
  if (!existsSync(SOURCE) && !existsSync(COMPRESSED)) {
    console.error(`Missing video at ${SOURCE}`);
    process.exit(1);
  }

  const cloudName = requireEnv("CLOUDINARY_CLOUD_NAME");
  const apiKey = requireEnv("CLOUDINARY_API_KEY");
  const apiSecret = requireEnv("CLOUDINARY_API_SECRET");

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  const input = existsSync(COMPRESSED) && mb(COMPRESSED) <= MAX_FREE_MB ? COMPRESSED : SOURCE;
  const filePath = compressIfNeeded(input);
  const fileMb = mb(filePath);

  console.log(`Uploading ${filePath} (${fileMb.toFixed(1)} MB) as ${PUBLIC_ID}…`);

  const upload = await cloudinary.uploader.upload_large(filePath, {
    resource_type: "video",
    public_id: PUBLIC_ID,
    overwrite: true,
    chunk_size: 6_000_000,
    eager: [{ quality: "auto", fetch_format: "mp4" }],
  });

  // Prefer a delivery URL that browsers can play as <video src>
  const url =
    upload.secure_url?.replace("/upload/", "/upload/f_mp4,q_auto/") ||
    `https://res.cloudinary.com/${cloudName}/video/upload/f_mp4,q_auto/${PUBLIC_ID}.mp4`;

  upsertEnvVar("NEXT_PUBLIC_HERO_VIDEO_URL", url);

  console.log("\nUpload complete.");
  console.log(`URL: ${url}`);
  console.log("Wrote NEXT_PUBLIC_HERO_VIDEO_URL to .env");
  console.log("\nNext: add the same env var in Vercel → Project → Settings → Environment Variables, then redeploy.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
