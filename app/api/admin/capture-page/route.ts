const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const maxDuration = 60;

function captureErrorDetail(message: string) {
  const lines = message
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const useful = lines.find((line) =>
    /shared librar|cannot open shared object|GLIBC_|Permission denied|No such file or directory|error while loading|out of memory|namespace|\/dev\/shm/i.test(
      line,
    ),
  );
  if (useful) {
    return useful.replace(/^\[pid=\d+\](?:\[err\])?\s*/, "").slice(0, 180);
  }
  if (
    !message ||
    message.includes("Executable doesn't exist") ||
    message.includes("playwright install") ||
    message.includes("browser has been closed") ||
    message.includes("<launching>") ||
    message.length > 180
  ) {
    return "Could not capture the project page.";
  }
  return message;
}

async function isAdminRequest(request: Request) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return false;
  }

  const response = await fetch(`${API_URL}/api/auth/me/`, {
    headers: { Authorization: authorization },
    cache: "no-store",
  });
  return response.ok;
}

export async function POST(request: Request) {
  if (!(await isAdminRequest(request))) {
    return Response.json({ detail: "Sign in as an admin to capture a page." }, { status: 401 });
  }

  let url = "";
  try {
    const body = (await request.json()) as { url?: unknown };
    url = typeof body.url === "string" ? body.url.trim() : "";
  } catch {
    return Response.json({ detail: "Enter a project link." }, { status: 400 });
  }

  if (!url) {
    return Response.json({ detail: "Enter a project link." }, { status: 400 });
  }

  try {
    const { capturePageScreenshot } = await import("@/lib/capture-page");
    const image = await capturePageScreenshot(url);
    return new Response(new Uint8Array(image), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    console.error("Project page capture failed:", message);
    return Response.json({ detail: captureErrorDetail(message) }, { status: 400 });
  }
}
