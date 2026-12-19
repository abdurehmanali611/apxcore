import { AUTH_ACCESS_KEY } from "@/lib/api";
import { uploadImageToCloudinary } from "@/lib/cloudinary";

export function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function captureProjectPageImage(url: string) {
  const token =
    typeof window !== "undefined" ? localStorage.getItem(AUTH_ACCESS_KEY) : null;

  const response = await fetch("/api/admin/capture-page", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    let detail = "Could not capture the project page.";
    try {
      const data = (await response.json()) as { detail?: string };
      if (data.detail) {
        detail = data.detail;
      }
    } catch {
      // Keep the generic message when the error body is not JSON.
    }
    throw new Error(detail);
  }

  const blob = await response.blob();
  const file = new File([blob], "project-page.png", { type: "image/png" });
  return uploadImageToCloudinary(file, { folder: "apxcore/products" });
}
