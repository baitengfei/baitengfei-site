import { execFileSync } from "node:child_process";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  let commit = process.env.DEPLOY_COMMIT?.trim();

  if (!commit) {
    try {
      commit = execFileSync("git", ["rev-parse", "HEAD"], {
        encoding: "utf8",
        timeout: 2_000,
      }).trim();
    } catch {
      commit = "unknown";
    }
  }

  return new Response(`${commit}\n`, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
