const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const maxDuration = 60;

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
    const detail =
      !message ||
      message.includes("Executable doesn't exist") ||
      message.includes("playwright install") ||
      message.includes("browser has been closed")
        ? "Could not capture the project page."
        : message;
    return Response.json({ detail }, { status: 400 });
  }
}
