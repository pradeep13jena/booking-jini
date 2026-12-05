// Studio settings come from studio/.env (see .env.example).
// Sanity only exposes variables prefixed SANITY_STUDIO_ to the Studio.

function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Missing ${name}. Copy studio/.env.example to studio/.env and fill it in.`);
  return value;
}

// Written out in full (not process.env[name]) so the build can inline them
export const projectId = required("SANITY_STUDIO_PROJECT_ID", process.env.SANITY_STUDIO_PROJECT_ID);
export const dataset = process.env.SANITY_STUDIO_DATASET || "production";

// Keep in step with apiVersion in src/lib/sanity/client.ts
export const apiVersion = "2026-10-01";
